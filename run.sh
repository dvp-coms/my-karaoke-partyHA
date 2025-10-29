#!/usr/bin/with-contenv sh
#chmod 666 /var/run/docker.sock
#docker run -i -v /var/run/docker.sock:/var/run/docker.sock -v /usr/bin/docker:/usr/bin/docker ubuntu:latest bash
#docker info
#./start-database.sh
pnpm build
pnpm db:push
#mkdir /app
#cd /app
#export PATH="/app/node_modules/.bin:$PATH"
#pnpm vercel-build
#pnpm dev:pk
#npx partykit deploy
#pnpm dev
#node server.js
concurrently --names "SERVER,CLIENT" "pnpm dev:pk" "pnpm dev"
