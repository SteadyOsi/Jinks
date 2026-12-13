# ---------- Stage 1: build the Angular client ----------
FROM docker.io/library/node:24-slim AS client-build

WORKDIR /client

COPY client-2.0/package.json client-2.0/package-lock.json ./
RUN npm ci

COPY client-2.0/ ./
RUN npx ng build


# ---------- Stage 2: the final image ----------
FROM docker.io/library/node:24-slim

WORKDIR /app

COPY server/package.json server/package-lock.json ./
RUN npm ci

COPY server/ ./

# Take only the built files from stage 1.
COPY --from=client-build /client/dist/client-2.0/browser ./public

ENV DB_PATH=/data/jinksData.db
RUN mkdir -p /data

EXPOSE 3000

CMD ["npm", "run", "dev"]