FROM node:20-alpine AS dev

WORKDIR /usr/local/app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]

FROM node:20-alpine AS builder

WORKDIR /usr/local/app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM node:20-alpine AS prod

WORKDIR /usr/local/app

COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

COPY --from=builder /usr/local/app/.next ./.next
COPY --from=builder /usr/local/app/public ./public
COPY --from=builder /usr/local/app/next.config.ts ./next.config.ts

EXPOSE 3000

CMD ["npm", "start"]