

# ---------- Build ----------
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Passe no build: --build-arg VITE_API_URL=/api
ARG VITE_API_URL=http://localhost:3000/api
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# ---------- Runtime (Nginx) ----------
FROM nginx:1.27-alpine AS runner

# Configuração para SPA + proxy opcional /api
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Build do Vite
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]