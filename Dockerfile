FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY client ./client
RUN npm install --production
COPY check.js ./
CMD ["node", "check.js"]
