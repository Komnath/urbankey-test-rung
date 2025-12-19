FROM golang:1.21-alpine

WORKDIR /app

COPY go.mod ./
# COPY go.sum ./ # go.sum might not exist yet
RUN go mod download || true # Try to download, ignore if fails (will fail if no go.sum/network issues, but go get will fix it)

COPY . .

# Initialize module if not already (for fresh checkout)
RUN go mod tidy

RUN go build -o main .

EXPOSE 8080

CMD ["./main"]
