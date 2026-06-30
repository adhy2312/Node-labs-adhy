FROM golang:1.22-alpine AS builder

WORKDIR /app

# Copy mod files
COPY go.mod go.sum ./
RUN go mod download

# Copy source
COPY . .

# Build
RUN CGO_ENABLED=0 GOOS=linux go build -o /app/bin/api ./cmd/api

FROM alpine:latest
WORKDIR /app
COPY --from=builder /app/bin/api .

EXPOSE 8080
CMD ["./api"]
