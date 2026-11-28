import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://acnvbvkunxkkjxuthxly.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_TT-Am_Qtw8Ix4lHjr9xbow_QAOk4TiV";

export const createClient = () =>
  createBrowserClient(
    supabaseUrl,
    supabaseKey
  );
