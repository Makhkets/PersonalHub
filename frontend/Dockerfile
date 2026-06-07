# ---- Build stage ----
FROM node:22-alpine AS build
WORKDIR /app

RUN npm config set fetch-retries 5 \
 && npm config set fetch-retry-maxtimeout 120000 \
 && npm config set fetch-timeout 600000

COPY package.json package-lock.json* ./
RUN npm install

COPY . .
# API base is same-origin /api (nginx proxies to backend)
ENV VITE_API_URL=/api
RUN npm run build

# ---- Serve stage ----
FROM nginx:1.27-alpine AS runtime
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
