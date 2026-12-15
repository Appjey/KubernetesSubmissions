# The project (Todo app)

Web server that reads its listening port from the `PORT` environment variable (default `3000`), logs `Server started in port NNNN` on startup, and serves an HTML page on `GET /`.

## Running locally

```bash
PORT=3000 node index.js
```

## Deploying to Kubernetes (k3d)

Create cluster with port mappings for NodePort (`8082 -> 30080`) and Ingress (`8081 -> 80`):

```bash
k3d cluster create --port 8082:30080@agent:0 -p 8081:80@loadbalancer --agents 2
```

Build, import, and apply manifests:

```bash
docker build -t todo-app:1.5 .
k3d image import todo-app:1.5 -c k3s-default
kubectl apply -f manifests/
kubectl get svc,pods
```

## Accessing via NodePort Service

Open http://localhost:8082 in a browser.
