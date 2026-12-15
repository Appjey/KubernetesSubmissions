# The project (Todo app)

Web server that reads its listening port from the `PORT` environment variable (default `3000`), logs `Server started in port NNNN` on startup, and serves an HTML page on `GET /`.

## Running locally

```bash
PORT=3000 node index.js
```

## Deploying to Kubernetes (k3d)

```bash
docker build -t todo-app:1.5 .
k3d image import todo-app:1.5 -c k3s-default
kubectl apply -f manifests/deployment.yaml
kubectl logs -l app=todo-app
```

## Accessing via port-forward

```bash
kubectl port-forward deployment/todo-app-dep 3003:3000
# Open http://localhost:3003 in a browser
```
