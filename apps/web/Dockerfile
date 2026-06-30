FROM node:20-alpine

WORKDIR /app

# We use standard next.js docker configuration
# Copy package files
COPY package.json package-lock.json* ./
RUN npm ci

# Copy all source files
COPY . .

# Build the Next.js application
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
