/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_APP_PIN: string;
  readonly VITE_HEADCOUNT_GOAL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
