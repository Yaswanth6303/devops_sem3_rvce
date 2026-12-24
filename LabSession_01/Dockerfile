FROM node:22-slim

WORKDIR /app 

COPY package*.json ./ 

RUN npm ci 

COPY src/index.js ./ 

EXPOSE 3000

ENV PORT=3000 

CMD ["npm", "start"]
