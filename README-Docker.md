# Todo App — Docker

Build the Docker image (run in `/home/ritik15/Desktop/todo-app`):

```bash
docker build -t todo-app:latest .
```

Run the container and map port 80 to 8080 on the host:

```bash
docker run --rm -p 8080:80 todo-app:latest
```

Then open http://localhost:8080 in your browser.

Notes:
- The image uses `nginx:stable-alpine` to serve the static files.
- If you want a development server with live reload, run a local static server instead of Docker.
