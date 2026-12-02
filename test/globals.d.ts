import type { Env as WorkerEnv } from "@/libraries/data";

// Type `env` and `exports` from "cloudflare:workers" for the tests
declare global {
  namespace Cloudflare {
    interface Env extends WorkerEnv {}
    interface GlobalProps {
      mainModule: typeof import("@/index");
    }
  }
}

export {};
