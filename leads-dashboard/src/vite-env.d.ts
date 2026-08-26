/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DYNAMICS_API_URL: string;
  readonly VITE_DYNAMICS_API_VERSION: string;
  readonly VITE_DYNAMICS_BEARER_TOKEN: string;
  readonly VITE_CACHE_TTL_MINUTES: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
