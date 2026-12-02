FROM node:24

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install the application dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

RUN npm run build

# Applies pending migrations, then starts the app
CMD ["npx", "ng", "serve", "--host", "0.0.0.0"]
