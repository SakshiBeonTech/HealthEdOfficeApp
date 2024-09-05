# Base image
FROM node:20-alpine

# Create app directory, this is in our container/in our image
WORKDIR /usr/src/app

# Install app dependencies
# A wildcard is used to ensure both package.json AND package-lock.json are copied
# where available (npm@5+)
COPY package*.json ./
# Install Angular CLI globally
#RUN npm install -g @angular/cli

#RUN npm ci --only=production
RUN npm install

# COPY ./src src

# If you are building your code for production
# RUN npm ci --only=production

# Bundle app source
COPY . .

#RUN ng build --configuration=production

EXPOSE 4200

# Set the maximum heap size for the Node.js process
ENV NODE_OPTIONS="--max-old-space-size=8192"

# Start the app
#CMD ["ng", "serve", "--host", "0.0.0.0"]
CMD ["npm", "start"]