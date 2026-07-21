FROM node:18-alpine

WORKDIR /app-frontend

COPY package.json package-lock.json* /app-frontend/

RUN npm ci --silent

COPY . /app-frontend

EXPOSE 3000

CMD ["npm", "run", "dev"]
