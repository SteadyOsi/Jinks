# Running Jinks with Podman

Run these commands from the repo root, the folder that contains `Containerfile`.

## 1. Build the image

```bash
podman build -t jinks .
```

- `podman build` builds an image from the `Containerfile`.
- `-t jinks` names the image `jinks`.
- `.` uses the current folder as the source for the build.

Run this again whenever you change the code.

## 2. Run the container

```bash
podman run --rm -d --name jinks -p 3000:3000 -v jinks-data:/data jinks
```

- `--rm` deletes the container when it stops, so old containers don't pile up.
- `-d` runs it in the background. Leave this out to see the output in your terminal; then press `Ctrl+C` to stop it.
- `--name jinks` names the container so other commands can refer to it.
- `-p 3000:3000` connects port 3000 on your machine to port 3000 in the container.
- `-v jinks-data:/data` stores the database in a volume named `jinks-data`, so your data is kept when the container is removed.
- `jinks` is the image to run.

Then open http://localhost:3000.

## Other useful commands

```bash
podman logs -f jinks   # show the server output
podman stop jinks      # stop the container (and remove it, because of --rm)
podman ps              # list running containers
```

## After changing code

```bash
podman stop jinks
podman build -t jinks .
podman run --rm -d --name jinks -p 3000:3000 -v jinks-data:/data jinks
```
