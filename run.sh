#!/usr/bin/with-contenv sh
pnpm build
pnpm db:push
concurrently --names "SERVER,CLIENT" "pnpm dev:pk" "pnpm dev"