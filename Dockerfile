ARG BUILD_FROM
FROM $BUILD_FROM
FROM node:lts-slim AS base


RUN apt-get update -y && \
    apt-get install -y openssl

WORKDIR /app
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* .npmrc* ./
COPY prisma .
RUN npm install -g pnpm concurrently
RUN pnpm install --unsafe-perm

COPY . .

ENV SKIP_ENV_VALIDATION=true

COPY run.sh /
RUN chmod a+x /run.sh

CMD [ "/bin/sh","/run.sh" ]

ARG BUILD_VERSION
LABEL \
  io.hass.version=${BUILD_VERSION} \
  io.hass.type="addon" \
  io.hass.arch="amd64"
