FROM node:18-alpine AS dev

WORKDIR /usr/local/app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npx prisma generate --schema=./prisma/schema.prisma

EXPOSE 3001

CMD ["npm", "run", "start:dev"]

FROM node:18-alpine AS prod

WORKDIR /usr/local/app

COPY package*.json ./

RUN npm ci --only=production && npm cache clean --force

COPY . .

RUN npx prisma generate --schema=./prisma/schema.prisma

RUN npm run build

EXPOSE 3001

CMD ["npm", "run", "start:prod"]
