FROM node:22-alpine

WORKDIR /app

COPY package.json .

RUN yarn install --network-timeout 1000000

RUN yarn global add serve

COPY . .

RUN yarn build

EXPOSE 3000

CMD ["serve", "-s", "dist"]