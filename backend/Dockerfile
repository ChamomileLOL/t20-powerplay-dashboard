# 1. Start with a lightweight version of Node.js (Alpine Linux)
FROM node:18-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy over the package.json and package-lock.json first
COPY package*.json ./

# 4. Install the exact dependencies (clean install)
RUN npm ci

# 5. Copy the rest of your backend code into the container
COPY . .

# 6. Expose the port our Node server runs on
EXPOSE 5000

# 7. The command to boot up the server
CMD ["npm", "start"]