/*
 * File: lib/supabase.ts
 * Author: Yassine Ouzzi
 * Date: 2026-12-01
 * Description: Creates the one Supabase client that the whole IMR movies app
 * shares. Input: the project URL and the publishable key, read from
 * .env.local through process.env. Processing: createClient turns those two
 * values into a client object, once, when the file is first imported.
 * Output: the exported supabase object, which pages and components use for
 * both the database (supabase.from("movies")) and for logging in
 * (supabase.auth).
 */

import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
