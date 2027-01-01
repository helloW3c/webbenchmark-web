package main

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"syscall"
	"time"
)

// netInterfaceInfo 描述一个可用于压测出站绑定的本地网卡。
type netInterfaceInfo struct {
	Name string `json:"name"`
	IP   string `json:"ip,omitempty"`
	MAC  string `json:"mac,omitempty"`
	Up   bool   `json:"up"`
}

// listNetworkInterfaces 枚举本机非回环网卡，优先列出带 IPv4 地址的网卡。
// 每个网卡取第一个非回环 IPv4 作为出站绑定地址；没有 IPv4 的网卡仍列出（IP 为空）。
func listNetworkInterfaces() []netInterfaceInfo {
	ifaces, err := net.Interfaces()
	if err != nil {
		return nil
	}
	withIP := make([]netInterfaceInfo, 0, len(ifaces))
	withoutIP := make([]netInterfaceInfo, 0)
	for _, iface := range ifaces {
		info := netInterfaceInfo{
			Name: iface.Name,
			MAC:  iface.HardwareAddr.String(),
			Up:   iface.Flags&net.FlagUp != 0,
		}
		if iface.Flags&net.FlagLoopback != 0 {
			continue
		}
		addrs, err := iface.Addrs()
		if err == nil {
			for _, a := range addrs {
				var ip net.IP
				switch v := a.(type) {
				case *net.IPNet:
					ip = v.IP
				case *net.IPAddr:
					ip = v.IP
				}
				if ip == nil || ip.IsLoopback() {
					continue
				}
				if v4 := ip.To4(); v4 != nil {
					info.IP = v4.String()
					break
				}
			}
		}
		if info.IP != "" {
			withIP = append(withIP, info)
		} else {
			withoutIP = append(withoutIP, info)
		}
	}
	return append(withIP, withoutIP...)
}

// interfaceIPByName 校验网卡名并返回其 IPv4 地址；空名表示由系统自动选择。
func interfaceIPByName(name string) (string, error) {
	if name == "" {
		return "", nil
	}
	for _, info := range listNetworkInterfaces() {
		if info.Name == name {
			if info.IP == "" {
				return "", fmt.Errorf("interface %q has no IPv4 address", name)
			}
			return info.IP, nil
		}
	}
	return "", fmt.Errorf("interface %q not found", name)
}

var (
	// 以下变量便于单元测试指向本地模拟服务，生产默认访问 Bing 随机图片。
	bingImageArchiveURL = "https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1"
	bingBaseURL         = "https://www.bing.com"
	bingAllowedHosts    = []string{"www.bing.com", "bing.com"}
	bingTestTimeout     = 10 * time.Second
)

type interfaceTestResult struct {
	OK        bool   `json:"ok"`
	Interface string `json:"interface"`
	IP        string `json:"ip,omitempty"`
	Status    int    `json:"status,omitempty"`
	Bytes     int64  `json:"bytes,omitempty"`
	ElapsedMs int64  `json:"elapsedMs"`
	ImageURL  string `json:"imageUrl,omitempty"`
	Error     string `json:"error,omitempty"`
}

// newInterfaceTestClient 构造绑定到指定 IPv4 的 HTTP 客户端，用于网卡连通性测试。
func newInterfaceTestClient(localIP string) *http.Client {
	tr := &http.Transport{
		TLSClientConfig:       &tls.Config{MinVersion: tls.VersionTLS12},
		ForceAttemptHTTP2:     true,
		MaxIdleConns:          2,
		DisableKeepAlives:     true,
		TLSHandshakeTimeout:   5 * time.Second,
		ResponseHeaderTimeout: 5 * time.Second,
	}
	if ip := net.ParseIP(localIP); ip != nil && ip.To4() != nil {
		tr.DialContext = (&net.Dialer{
			Timeout:   5 * time.Second,
			KeepAlive: 30 * time.Second,
			LocalAddr: &net.TCPAddr{IP: ip},
		}).DialContext
	}
	return &http.Client{Transport: tr, Timeout: bingTestTimeout}
}

// testInterfaceBing 用所选网卡依次 GET Bing 每日图片接口与随机图片本身，
// 校验图片返回 HTTP 200 且内容非空，用来验证该网卡能否正常访问外网。
func testInterfaceBing(name string) interfaceTestResult {
	start := time.Now()
	res := interfaceTestResult{Interface: name}
	ip, err := interfaceIPByName(name)
	if err != nil {
		res.Error = err.Error()
		res.ElapsedMs = time.Since(start).Milliseconds()
		return res
	}
	res.IP = ip
	client := newInterfaceTestClient(ip)
	defer client.CloseIdleConnections()

	archiveResp, err := client.Get(bingImageArchiveURL)
	if err != nil {
		res.Error = fmt.Sprintf("cannot reach Bing image API: %v", err)
		res.ElapsedMs = time.Since(start).Milliseconds()
		return res
	}
	var archive struct {
		Images []struct {
			URL string `json:"url"`
		} `json:"images"`
	}
	decodeErr := json.NewDecoder(io.LimitReader(archiveResp.Body, 1<<16)).Decode(&archive)
	_ = archiveResp.Body.Close()
	if decodeErr != nil {
		res.Status = archiveResp.StatusCode
		res.Error = fmt.Sprintf("invalid Bing image API response (HTTP %d): %v", archiveResp.StatusCode, decodeErr)
		res.ElapsedMs = time.Since(start).Milliseconds()
		return res
	}
	if archiveResp.StatusCode != http.StatusOK || len(archive.Images) == 0 || archive.Images[0].URL == "" {
		res.Status = archiveResp.StatusCode
		res.Error = fmt.Sprintf("Bing image API returned no image (HTTP %d)", archiveResp.StatusCode)
		res.ElapsedMs = time.Since(start).Milliseconds()
		return res
	}

	// 仅允许来自 Bing 域名的 HTTPS 图片地址，避免把测试变成任意内网探测。
	imageRef := strings.TrimSpace(archive.Images[0].URL)
	imageURL := imageRef
	if !strings.HasPrefix(imageRef, "http://") && !strings.HasPrefix(imageRef, "https://") {
		base, err := url.Parse(bingBaseURL)
		if err != nil {
			res.Error = "invalid Bing base URL"
			res.ElapsedMs = time.Since(start).Milliseconds()
			return res
		}
		rel, err := url.Parse(imageRef)
		if err != nil || rel.IsAbs() || !strings.HasPrefix(imageRef, "/") {
			res.Error = "Bing image API returned an unexpected image path"
			res.ElapsedMs = time.Since(start).Milliseconds()
			return res
		}
		imageURL = base.ResolveReference(rel).String()
	}
	u, err := url.Parse(imageURL)
	hostOK := err == nil && (u.Scheme == "https" || u.Scheme == "http")
	if hostOK {
		host := strings.ToLower(u.Hostname())
		hostOK = false
		for _, allowed := range bingAllowedHosts {
			if host == strings.ToLower(allowed) || strings.HasSuffix(host, "."+strings.ToLower(allowed)) {
				hostOK = true
				break
			}
		}
	}
	if !hostOK {
		res.Error = "Bing image API returned an unexpected image URL"
		res.ElapsedMs = time.Since(start).Milliseconds()
		return res
	}

	imgResp, err := client.Get(imageURL)
	if err != nil {
		res.Error = fmt.Sprintf("cannot GET Bing random image: %v", err)
		res.ElapsedMs = time.Since(start).Milliseconds()
		return res
	}
	defer imgResp.Body.Close()
	n, readErr := io.Copy(io.Discard, io.LimitReader(imgResp.Body, 8<<20))
	res.Status = imgResp.StatusCode
	res.ImageURL = imageURL
	if imgResp.StatusCode != http.StatusOK {
		res.Error = fmt.Sprintf("Bing random image returned HTTP %d", imgResp.StatusCode)
	} else if readErr != nil {
		res.Error = fmt.Sprintf("failed to read Bing random image: %v", readErr)
	} else if n == 0 {
		res.Error = "Bing random image response was empty"
	} else {
		res.Bytes = n
		res.OK = true
	}
	res.ElapsedMs = time.Since(start).Milliseconds()
	return res
}

// newBoundDialers 为 newDialer 准备 TCP/UDP 两套可选源 IP 绑定拨号器。
func newBoundDialers(localIP string, rcvBuf int) (tcpDialer, udpDialer, plainDialer *net.Dialer) {
	applyControl := func(d *net.Dialer) {
		if rcvBuf > 0 {
			d.Control = func(_, _ string, c syscall.RawConn) error {
				var setErr error
				if err := c.Control(func(fd uintptr) { setErr = setRecvBuf(fd, rcvBuf) }); err != nil {
					return err
				}
				return setErr
			}
		}
	}
	plainDialer = &net.Dialer{Timeout: 30 * time.Second, KeepAlive: 30 * time.Second}
	applyControl(plainDialer)
	ip := net.ParseIP(localIP)
	if ip == nil || ip.To4() == nil {
		return plainDialer, plainDialer, plainDialer
	}
	tcpDialer = &net.Dialer{
		Timeout:   30 * time.Second,
		KeepAlive: 30 * time.Second,
		LocalAddr: &net.TCPAddr{IP: ip},
	}
	udpDialer = &net.Dialer{
		Timeout:   30 * time.Second,
		KeepAlive: 30 * time.Second,
		LocalAddr: &net.UDPAddr{IP: ip},
	}
	applyControl(tcpDialer)
	applyControl(udpDialer)
	return tcpDialer, udpDialer, plainDialer
}

// chooseBoundDialer 仅在目标为 IPv4 时启用源 IP 绑定，避免把 IPv6 目标误绑到 IPv4 网卡。
func chooseBoundDialer(ctx context.Context, network, host, localIP string, ips ipArray, family ipFamily,
	tcpDialer, udpDialer, plainDialer *net.Dialer) *net.Dialer {
	if localIP == "" || family == familyIPv6 {
		return plainDialer
	}
	bind := func() *net.Dialer {
		if strings.Contains(network, "udp") {
			return udpDialer
		}
		return tcpDialer
	}
	if len(ips) > 0 || family == familyIPv4 || strings.HasSuffix(network, "4") {
		return bind()
	}
	if ip := net.ParseIP(host); ip != nil {
		if ip.To4() != nil {
			return bind()
		}
		return plainDialer
	}
	addrs, err := cachedLookup(ctx, host)
	if err == nil && len(addrs) > 0 && addrs[0].IP.To4() != nil {
		return bind()
	}
	return plainDialer
}

var ifaceTestMu sync.Mutex

// testSelectedInterface 串行执行网卡测试，避免并发请求同时打满外网带宽。
func testSelectedInterface(name string) interfaceTestResult {
	ifaceTestMu.Lock()
	defer ifaceTestMu.Unlock()
	return testInterfaceBing(name)
}
