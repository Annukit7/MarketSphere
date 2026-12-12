FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
COPY services/api/package.json services/api/package.json
COPY apps/web/package.json apps/web/package.json
RUN npm install
COPY services/api services/api
WORKDIR /app/services/api
RUN npx prisma generate && npm run build
EXPOSE 4000
CMD ["npm","start"]
