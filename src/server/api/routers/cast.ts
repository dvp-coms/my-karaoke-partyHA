import { log } from "next-axiom";
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import axios from 'axios';
import { env } from "~/env";

export const castRouter = createTRPCRouter({
  castToTV: publicProcedure
    .input(z.object({ URL: z.string() }))
    .query(async ({ input, ctx }) => {
      log.info("Casting to TV", { URL: input.URL });     

      axios.post('http://192.168.86.55:8123/api/webhook/-ZOFyoQ0TVuKfOghs39CBGkF-',
        {"content_id": input.URL
        },
        { headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer ${env.HA_TOKEN}"
        }})
       .then((response) => {
          log.info("Cast to TV Successful");
          return response;
        })
       .catch(function (error) {
         log.info("Error Casting to TV. " + error.message);
         if (error.response + " " + error.stack) {
          return(error.message + " " + error.data + " " + error.status + " " + error.headers + " " + error.stack);
         } else if (error.request) {
          return(error.request + " " + error.stack); 
         } else {
          return(error.message + " " + error.stack);
         }
        }); 
        return null;
    }),
});
