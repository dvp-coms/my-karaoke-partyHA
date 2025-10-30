import { log } from "next-axiom";
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const youtubeRouter = createTRPCRouter({
  search: publicProcedure
    .input(z.object({ keyword: z.string() }))
    .query(async ({ input, ctx }) => {
      log.info("Searching for videos", { keyword: input.keyword });

      const videos = await ctx.youtube.searchVideo(input.keyword, 24);
      return videos;

      /*
      const cacheKey = `youtube-search:${input.keyword}`;
      log.info("connected to cache and checking2");
      const cachedVideos =
        await ctx.cache.get<ReturnType<typeof ctx.youtube.searchVideo>>(
          cacheKey,
        );
      log.info("finished cache check");
      if (cachedVideos === null) {
        // cache miss
        log.info("Cache miss, searching YouTube API", {
          keyword: input.keyword,
        });
        console.log("Cache miss, searching YouTube API", {
          keyword: input.keyword,
        });

        const videos = await ctx.youtube.searchVideo(input.keyword, 24);

        if (videos) {
          log.info("Storing results in cache for", { keyword: input.keyword });
          console.log("Storing results in cache for", { keyword: input.keyword });
          await ctx.cache.set(cacheKey, videos, 60 * 60 * 24); // 24h cache
        }

        return videos;
      }

      return cachedVideos;
      */
    }),
});
