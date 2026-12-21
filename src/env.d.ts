/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TMDB_IMAGE_BASE_URL: string;
  readonly VITE_PORTFOLIO_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly TMDB_API_BASE_URL: string;
      readonly TMDB_API_KEY: string;
    }
  }
}
