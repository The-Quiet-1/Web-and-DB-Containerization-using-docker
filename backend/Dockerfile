FROM node:18-alpine

WORKDIR /app

COPY package.json ./
RUN npm install

# Install PM2 globally
RUN npm install -g pm2

COPY . .

EXPOSE 3000

# IMPORTANT (use pm2-runtime)
# CMD ["pm2-runtime", "server.js"]
CMD ["pm2-runtime", "ecosystem.config.js"]

