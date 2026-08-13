FROM node:18-alpine

WORKDIR /app

# Install production dependencies only
COPY server/package.json server/package-lock.json ./
RUN npm ci --only=production || npm install --production

COPY server/ ./

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

CMD ["npm", "start"]
