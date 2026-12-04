import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // OpenNext runs the package's `build` script by default. Our `build` script
  // *is* the OpenNext build (so Cloudflare's default build command produces
  // .open-next/), so point OpenNext straight at Next.js to avoid recursion.
  buildCommand: "npx next build",
};
