FROM golang:1.26.12-alpine3.25 AS builder
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" -o /out/webbenchmark .

FROM alpine:3.25.1
RUN apk add --no-cache ca-certificates tzdata \
    && apk upgrade --no-cache busybox \
    && adduser -D -u 10001 webbench \
    && mkdir -p /app/config \
    && chown -R webbench:webbench /app
WORKDIR /app
COPY --from=builder /out/webbenchmark /usr/local/bin/webbenchmark
USER webbench
ENV WB_LISTEN=:9445
EXPOSE 9445
ENTRYPOINT ["/usr/local/bin/webbenchmark"]
CMD ["-web"]
