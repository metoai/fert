/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_R2_PUBLIC_URL?: string;
  readonly VITE_R2_SHOWREEL_VIDEO_URL?: string;
  readonly VITE_R2_SHOWREEL_POSTER_URL?: string;
  readonly VITE_SUPABASE_FUNCTION_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_CONTACT_PHONE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
