FROM node:20-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci

FROM node:20-alpine AS build 

WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules

COPY . .

RUN npm prune --omit=dev

FROM node:20-alpine AS runtime

ENV NODE_ENV=production

WORKDIR /app

COPY --from=build /app .

RUN addgroup -S nodejs && adduser -S nodeuser -G nodejs

USER nodeuser

EXPOSE 5000

CMD ["node" , "src/server.js" , "echo watsons"]

