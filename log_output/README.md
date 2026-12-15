# Log output

Generates a random UUID on startup, stores it in memory, outputs it every 5 seconds with an ISO timestamp, and serves the current status over HTTP on `GET /`.

## Running locally

```bash
PORT=3000 node index.js
```

## Deploying to Kubernetes (k3d)

```bash
docker build -t log-output:1.7 .
k3d image import log-output:1.7 -c k3s-default
kubectl apply -f manifests/
kubectl get svc,ing,pods
```

## Accessing via Ingress

Open http://localhost:8081 in a browser.
