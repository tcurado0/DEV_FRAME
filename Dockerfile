FROM node:20-alpine
WORKDIR /usr/src/app

# copie package.json e package-lock (se existir)
COPY package*.json ./

# instale dependências (use npm ci se tiver package-lock.json)
RUN npm ci --production --silent

# copie o resto do app
COPY . .

ENV NODE_ENV=production
CMD ["node", "src/index.js"]
