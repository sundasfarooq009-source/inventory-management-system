# Base Image
FROM node:18-alpine

# Set Working Directory
WORKDIR /usr/src/app

# Copy Package Files
COPY package*.json ./

# Install Dependencies
RUN npm install --production

# Copy Rest of the Server Application Code
COPY . .

# Expose Active Port
EXPOSE 5000

# Start Production Server
CMD ["node", "index.js"]