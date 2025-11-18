FROM node:20-alpine AS dev

RUN apk add --no-cache netcat-openbsd

WORKDIR /usr/local/app

COPY package*.json ./

RUN npm ci

COPY . .

ENV DATABASE_URL="postgresql://placeholder@localhost:5432/placeholder"
RUN npx prisma generate --schema=./prisma/schema.prisma

COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 3001

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["npm", "run", "start:dev"]

FROM node:20-alpine AS prod

RUN apk add --no-cache netcat-openbsd

WORKDIR /usr/local/app

COPY package*.json ./

RUN npm ci --only=production && npm cache clean --force

COPY . .

ENV DATABASE_URL="postgresql://placeholder@localhost:5432/placeholder"
RUN npx prisma generate --schema=./prisma/schema.prisma

RUN npm run build

COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 3001

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["npm", "run", "start:prod"]
