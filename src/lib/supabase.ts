import { createClient } from "@supabase/supabase-js";

// NOTE: ! stands for non-null assertion operator, it tells TypeScript that the value will not be null or undefined.
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Create a Supabase client using the URL and service role key from environment variables.
export const supabase = createClient(
    supabaseUrl,
    supabaseServiceRoleKey
);