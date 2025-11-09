import { log } from "next-axiom";
import { z } from "zod";
import { env } from "~/env";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import axios from 'axios';

export const partyRouter = createTRPCRouter({
  create: publicProcedure
    .input(z.object({ name: z.string().min(3) }))
    .mutation(async ({ ctx, input }) => {
      log.info("Creating party", { name: input.name });

      const party = await ctx.db.party.createWithHash(input);

      const res = await fetch(
        `${env.NEXT_PUBLIC_PARTYKIT_URL}/party/${party.hash}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (!res.ok) {
        await ctx.db.party.delete({ where: { id: party.id } });

        log.error("Failed to create party", { response: res });
        throw new Error("Failed to create party");
      }

      log.info("Party created", { party });
      log.info("Casting Party ID to HA", { partyHash: party.hash } );
      axios.post('http://192.168.86.55:8123/api/webhook/-HUsM1Le3QJ5UULFzllWCmlV0',
        {"content_id": party.hash 
        },
        { headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer ${env.HA_TOKEN}"
        }})
       .then((response) => {
          log.info("Cast Hash Successful");
          return response;
        })
       .catch(function (error) {
         log.info("Error Casting Hash. " + error.message);
         if (error.response + " " + error.stack) {
          return(error.message + " " + error.data + " " + error.status + " " + error.headers + " " + error.stack);
         } else if (error.request) {
          return(error.request + " " + error.stack); 
         } else {
          return(error.message + " " + error.stack);
         }
        }); 

      return party;
    }),

  getByHash: publicProcedure
    .input(z.object({ hash: z.string() }))
    .query(({ input, ctx }) => {
      const party = ctx.db.party.findUnique({ where: { hash: input.hash } });

      return party;
    }),
});
