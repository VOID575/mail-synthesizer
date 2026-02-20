FROM node:18-alpine
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY ./frontend/package*.json ./

# Install the dependencies
RUN npm install

# Copy all files from the directory frontend to the working directory in the container
COPY ./frontend .

EXPOSE 5173

# Command runned when starting the container
CMD ["npm", "run", "dev"]