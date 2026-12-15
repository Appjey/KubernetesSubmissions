# The project (Todo app)

Web server that reads its listening port from the `PORT` environment variable (default `3000`) and logs `Server started in port NNNN` on startup.

## Running locally

```bash
PORT=3000 node index.js
```

## Deploying to Kubernetes (k3d)

```bash
docker build -t todo-app:1.2 .
k3d image import todo-app:1.2 -c k3s-default
kubectl create deployment todo-app-dep --image=todo-app:1.2
kubectl logs -l app=todo-app-dep
```