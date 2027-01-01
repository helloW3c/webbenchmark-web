package main

import (
	"context"
	"encoding/json"
	"net"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
	"time"
)

func TestListNetworkInterfacesAndValidate(t *testing.T) {
	ifaces := listNetworkInterfaces()
	if len(ifaces) == 0 {
		t.Fatal("expected at least one non-loopback interface")
	}
	found := false
	for _, it := range ifaces {
		if it.IP != "" {
			found = true
			if ip, err := interfaceIPByName(it.Name); err != nil || ip != it.IP {
				t.Fatalf("interfaceIPByName(%q) = %q, %v; want %q", it.Name, ip, err, it.IP)
			}
		}
	}
	if !found {
		t.Fatal("expected at least one interface with IPv4")
	}
	if _, err := interfaceIPByName("__no_such_interface__"); err == nil {
		t.Fatal("invalid interface should be rejected")
	}
	if ip, err := interfaceIPByName(""); err != nil || ip != "" {
		t.Fatalf("empty interface should mean auto-select, got %q, %v", ip, err)
	}
}

func TestNewBoundDialersAndSelection(t *testing.T) {
	tcp4, udp4, plain := newBoundDialers("127.0.0.1", 0)
	if tcp4 == plain || udp4 == plain {
		t.Fatal("bound dialers should differ from plain dialer")
	}
	if tcp4.LocalAddr.(*net.TCPAddr).IP.String() != "127.0.0.1" {
		t.Fatal("TCP dialer not bound to local IP")
	}
	if udp4.LocalAddr.(*net.UDPAddr).IP.String() != "127.0.0.1" {
		t.Fatal("UDP dialer not bound to local IP")
	}
	ctx := context.Background()
	if got := chooseBoundDialer(ctx, "tcp", "example.com", "", nil, familyAny, tcp4, udp4, plain); got != plain {
		t.Fatal("no local IP should use plain dialer")
	}
	if got := chooseBoundDialer(ctx, "tcp", "example.com", "127.0.0.1", nil, familyIPv6, tcp4, udp4, plain); got != plain {
		t.Fatal("IPv6 family should not bind IPv4 local IP")
	}
	if got := chooseBoundDialer(ctx, "tcp", "::1", "127.0.0.1", nil, familyAny, tcp4, udp4, plain); got != plain {
		t.Fatal("IPv6 literal target should not bind IPv4 local IP")
	}
	if got := chooseBoundDialer(ctx, "tcp", "127.0.0.1", "127.0.0.1", nil, familyAny, tcp4, udp4, plain); got != tcp4 {
		t.Fatal("IPv4 target should bind TCP dialer")
	}
	if got := chooseBoundDialer(ctx, "udp4", "127.0.0.1", "127.0.0.1", nil, familyAny, tcp4, udp4, plain); got != udp4 {
		t.Fatal("UDP target should bind UDP dialer")
	}
}

func TestTestInterfaceBingWithMockServer(t *testing.T) {
	oldArchive, oldBase, oldAllowed, oldTimeout := bingImageArchiveURL, bingBaseURL, bingAllowedHosts, bingTestTimeout
	defer func() {
		bingImageArchiveURL, bingBaseURL, bingAllowedHosts, bingTestTimeout = oldArchive, oldBase, oldAllowed, oldTimeout
	}()

	var imgMode string
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch {
		case strings.HasPrefix(r.URL.Path, "/HPImageArchive.aspx"):
			_ = json.NewEncoder(w).Encode(map[string]interface{}{
				"images": []map[string]string{{"url": "/th?id=OHR.MockImage"}},
			})
		case r.URL.Path == "/th" && r.URL.Query().Get("id") == "OHR.MockImage":
			switch imgMode {
			case "empty":
				w.WriteHeader(http.StatusOK)
			case "fail":
				w.WriteHeader(http.StatusInternalServerError)
			default:
				_, _ = w.Write([]byte("mock-bing-image-bytes"))
			}
		default:
			http.NotFound(w, r)
		}
	}))
	defer srv.Close()

	u, err := url.Parse(srv.URL)
	if err != nil {
		t.Fatal(err)
	}
	bingImageArchiveURL = srv.URL + "/HPImageArchive.aspx?format=js&idx=0&n=1"
	bingBaseURL = srv.URL
	bingAllowedHosts = append(append([]string(nil), bingAllowedHosts...), u.Hostname())
	bingTestTimeout = 3 * time.Second

	ifaces := listNetworkInterfaces()
	var name string
	for _, it := range ifaces {
		if it.IP != "" {
			name = it.Name
			break
		}
	}
	if name == "" {
		t.Skip("no usable IPv4 interface")
	}

	res := testInterfaceBing(name)
	if !res.OK || res.Status != http.StatusOK || res.Bytes != int64(len("mock-bing-image-bytes")) || res.IP == "" {
		t.Fatalf("expected successful bing image test, got %+v", res)
	}

	imgMode = "empty"
	if res := testInterfaceBing(name); res.OK || res.Error == "" {
		t.Fatalf("empty image should fail: %+v", res)
	}
	imgMode = "fail"
	if res := testInterfaceBing(name); res.OK || res.Status != http.StatusInternalServerError {
		t.Fatalf("image HTTP 500 should fail: %+v", res)
	}
	imgMode = ""

	if res := testInterfaceBing("__no_such_interface__"); res.OK || res.Error == "" {
		t.Fatalf("unknown interface should fail: %+v", res)
	}

	// Bing 返回非白名单域名时必须拒绝，防止任意地址探测。
	bingImageArchiveURL = srv.URL + "/HPImageArchive.aspx?format=js&idx=0&n=1"
	srvBad := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		_, _ = w.Write([]byte(`{"images":[{"url":"https://127.0.0.1:1/secret"}]}`))
	}))
	defer srvBad.Close()
	bingImageArchiveURL = srvBad.URL + "/HPImageArchive.aspx"
	bingAllowedHosts = []string{"www.bing.com", "bing.com"}
	if res := testInterfaceBing(name); res.OK || !strings.Contains(res.Error, "unexpected image URL") {
		t.Fatalf("untrusted image URL should be rejected: %+v", res)
	}
}
