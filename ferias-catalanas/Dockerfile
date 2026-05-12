FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build -- --configuration production

RUN if [ -d "dist/ferias-catalanas/browser" ]; then \
    cp -r dist/ferias-catalanas/browser dist/ferias-catalanas-out; \
  else \
    cp -r dist/ferias-catalanas dist/ferias-catalanas-out; \
  fi

FROM nginx:alpine

COPY default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ferias-catalanas-out /usr/share/nginx/html
