import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  // رسالة واضحة في الـ console لو نسيت تظبط الـ .env
  console.error(
    "[Supabase] متغيرات البيئة ناقصة. اتأكد إن VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY موجودين في ملف .env"
  );
}

export const supabase = createClient(url ?? "", anonKey ?? "", {
  realtime: { params: { eventsPerSecond: 10 } },
});

export const isSupabaseConfigured = Boolean(url && anonKey);
