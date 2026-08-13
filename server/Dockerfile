FROM node:18-alpine

WORKDIR /app

# Install production dependencies only
COPY server/package.json server/package-lock.json ./
RUN npm ci --only=production || npm install --production

COPY server/ ./

EXPOSE 3000
CMD ["node", "src/index.js"]
