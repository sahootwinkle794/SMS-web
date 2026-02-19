ARG BASE_IMAGE=node:22-alpine
ARG ENV=dev

# ---------- BUILD STAGE ----------
FROM ${BASE_IMAGE} AS build
ARG ENV

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

# Copy correct env file
RUN touch .env && \
    if [ -f ".env.${ENV}" ]; then cp ".env.${ENV}" .env; fi

RUN npm run build

# ---------- RUNTIME STAGE ----------
FROM ${BASE_IMAGE} AS runtime
ARG ENV

WORKDIR /usr/src/app

ENV NODE_ENV=${ENV}

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/.env ./

EXPOSE 8001

CMD ["node", "dist/main.js"]
