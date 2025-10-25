# Use a minimal base image
FROM node:alpine

# Set working directory
WORKDIR /app

# Copy only package manager files first (for better layer caching)
COPY package*.json ./

# Install pnpm globally
RUN npm install -g pnpm

# Install dependencies using pnpm
RUN pnpm install

# Copy the rest of the source code
COPY . .

# Expose the port your app runs on (adjust if needed)
EXPOSE 8080

# Start the application
CMD ["npm", "run", "start"]
