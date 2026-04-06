FROM node:22-alpine

WORKDIR /app
ENV DATABASE_URL=file:./prisma/dev.db

COPY package.json package-lock.json* ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 4000

CMD ["sh", "-c", "npx prisma migrate deploy && npm run db:seed && npm run start"]
