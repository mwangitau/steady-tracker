import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  // Surfaced in the UI too (see App.jsx), but log clearly for the console
  // during local dev / a first deploy before env vars are set.
  console.warn(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Copy .env.example to .env and fill in your Supabase project credentials."
  );
}

export const supabase = createClient(url || "", anonKey || "");
export const supabaseConfigured = Boolean(url && anonKey);
