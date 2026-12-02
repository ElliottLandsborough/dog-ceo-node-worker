import type { Env as WorkerEnv } from "@/libraries/data";

// Type the `env` exported by "cloudflare:workers" as the worker's Env
declare global {
  namespace Cloudflare {
    interface Env extends WorkerEnv {}
  }
}

export {};
