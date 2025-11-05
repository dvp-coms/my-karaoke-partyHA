# My Karaoke Party for Home Assistant

Building on the great work by https://github.com/empz, this is a version of My Karaoke Party designed as a Home Assistant add-on
I did this mainly so I can cast the result to my devices directly from the player

Changes
1) Made to work as Home Assistant add-on
2) The Home Assistant integration is basically just a call to trigger a Home Assistant addon with a specific webhook trigger. Home Assistant is what casts to the TV. The database used by this app is also moved to use the TimescaleDB addon for Home Assistant for convenience (so this runs more locally)
2) Removed the option to play the videos directly on the app (only casts or opens in new window)
3) Added capability to choose a non-youtube app (note this only creates a stub in the playlist to open the app, not necessarily play the specific content), since we use a variety of apps not just youtube and switching back and forth is challenging
4) Added capability to select your own logo via an environment variable (see .env.example)

NOTE: I'm not a professional coder so I'm sure there are plenty of bugs in this, but it works for my needs

Original Details for My Karaoke Party Below

---

# My Karaoke Party

![image](https://github.com/user-attachments/assets/45a1f009-d93a-487f-ada7-2b79b60dc416)

YouTube-based karaoke party web app with remote searching and queuing from QR code.

- Host a party.
- Join existing party via link or QR.
- Search karaoke videos on YouTube and add them to the queue.
- Queue is sorted by "fairness" to avoid mic hogs.

## Stack

Based on T3 App (https://create.t3.gg/)

- Next.js 14
- Postgres
- Prisma
- Tailwind
- PartyKit

## Development

1. Run `pnpm install` to install dependencies.
1. Copy .env.example to .env and fill in the values.
1. Run `pnpm db:push` to create the database.
1. Run `pnpm dev:pk` to start the PartyKit development server.
1. Run `pnpm dev` to start the development server.

## Contribution

I don't have time to work on this at the moment but I'll happy take in PRs and deploy changes to the live site at https://www.mykaraoke.party.
