FROM docker.io/library/node:22-slim

WORKDIR /app

COPY server/package.json server/package-lock.json ./
RUN npm ci

COPY server/ ./

EXPOSE 3000

ENV DB_PATH=/data/jinksData.db

CMD ["npm", "run", "dev"]