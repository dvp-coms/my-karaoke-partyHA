import { withAxiom } from "next-axiom"

// TODO: This is currently failing to build on Vercel
// import withSerwistInit from "@serwist/next";

// const withSerwist = withSerwistInit({
//   // Note: This is only an example. If you use Pages Router,
//   // use something else that works, such as "service-worker/index.ts".
//   swSrc: "src/app/sw.ts",
//   swDest: "public/sw.js",
// });

/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
//import { createNextEnv } from "./src/env.js";
//await createNextEnv();
/*(async () => {*/
  await import("./src/env.js");
//})();

/** @type {import("next").NextConfig} */
const config = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        port: '',
        pathname: '/**',
        search: '',
      }
    ]
  },
  allowedDevOrigins: [
    'homeassistant.local',
    '192.168.86.55',
  ]
};

//export default withSerwist(config);
export default withAxiom(config);
