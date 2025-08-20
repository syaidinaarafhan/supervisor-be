FROM node:18

# Set working directory
WORKDIR /usr/src/app

# Copy package.json & install dependencies
COPY package*.json ./
RUN npm install --production

# Install sequelize-cli globally
RUN npm install -g sequelize-cli

# Copy semua source code
COPY . .

# Pastikan folder migrations ada
RUN mkdir -p src/migrations src/models src/seeders

# Expose port backend
EXPOSE 2002

# Command default
CMD ["node", "server.js"]