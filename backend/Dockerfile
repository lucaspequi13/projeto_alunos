# Dockerfile para Backend (NestJS)
FROM node:lts-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
RUN npm install --save-dev @types/node
COPY . .
EXPOSE 4000
CMD ["npm", "run", "start:dev"]
