// The Worker's bindings from wrangler.jsonc. Server code reads them with `import { env } from "cloudflare:workers"`.
declare namespace Cloudflare {
  interface Env {
    ASSETS: Fetcher;
    SIGNUPS: DurableObjectNamespace<import("@/server/signups").SignupsStore>;
    EXPO_PUBLIC_TOOLKIT_URL: string;
    EXPO_PUBLIC_RORK_TOOLKIT_SECRET_KEY: string;
  }
}
