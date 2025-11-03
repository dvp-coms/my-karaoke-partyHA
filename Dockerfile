ARG BUILD_FROM
FROM $BUILD_FROM
#FROM node:22-alpine
FROM node:lts-slim AS base

#FROM base AS builder
#RUN apk add --no-cache \
#    nodejs \
#    npm \
#    python3 \
#    py3-pip \
#    postgresql \
#    openssl \
#    bash \
#    libstdc++ \
#    xdg-utils

RUN apt-get update -y && \
    apt-get install -y openssl

WORKDIR /app
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* .npmrc* ./
COPY prisma .
#COPY . .
RUN npm install -g pnpm concurrently
RUN pnpm install --unsafe-perm

#FROM base AS builder
#RUN apt-get update -y && \
#    apt-get install -y openssl

#WORKDIR /app
#COPY --from=deps /app/node_modules ./node_modules
#COPY . .
#ENV PATH /app/node_modules/.bin:$PATH
#COPY my-karaoke-party .
COPY . .

#EXPOSE 1999
#ENV PORT=1999
#RUN corepack enable pnpm
#RUN pnpm install --unsafe-perm
#RUN pnpm db:push
#RUN npx prisma migrate dev --preview-feature
#EXPOSE 1999
#ENV PORT=1999
#RUN pnpm dev:pk

#FROM base AS runner
#WORKDIR /app

ENV SKIP_ENV_VALIDATION=true
#ENV NODE_ENV=development
#RUN addgroup --system --gid 1001 nodejs
#RUN adduser --system --uid 1001 nextjs
#COPY --from=builder /app/public ./public
#COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
#COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

#USER nextjs
#EXPOSE 3000
#ENV PORT=3000
#ENV HOSTNAME="0.0.0.0"

# Copy data for add-on
#RUN chmod 666 /var/run/docker.sock
#COPY start-database.sh /
#RUN chmod a+x /start-database.sh
COPY run.sh /
RUN chmod a+x /run.sh

#CMD ["node","server.js"]
CMD [ "/bin/sh","/run.sh" ]

ARG BUILD_VERSION
LABEL \
  io.hass.version=${BUILD_VERSION} \
  io.hass.type="addon" \
  io.hass.arch="amd64"
