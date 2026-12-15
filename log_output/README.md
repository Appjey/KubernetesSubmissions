# Log output

Generates a random UUID on startup, stores it in memory, and outputs it every 5 seconds with an ISO timestamp.

## Running locally

```bash
node index.js
```

## Deploying to Kubernetes (k3d)

```bash
docker build -t log-output:1.1 .
k3d image import log-output:1.1 -c k3s-default
kubectl apply -f manifests/deployment.yaml
kubectl logs -f -l app=log-output
```