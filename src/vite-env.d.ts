/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_WS_HOST?: string;
  readonly VITE_WS_PORT?: string;
  readonly VITE_WS_KEY?: string;
  readonly VITE_WS_CLUSTER?: string;
  readonly VITE_WS_FORCE_TLS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

