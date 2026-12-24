FROM node:22-slim AS builder

WORKDIR /app 

COPY package*.json ./

RUN npm ci 

COPY src/index.js ./

FROM node:22-slim AS production

WORKDIR /app 

COPY --from=builder /app/node_modules ./node_modules 
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/index.js ./

EXPOSE 3000

ENV PORT=3000

CMD ["npm", "start"]
