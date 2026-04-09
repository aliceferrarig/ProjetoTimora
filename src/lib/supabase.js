import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://zetdibmotdmbyehhbcqj.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpldGRpYm1vdGRtYnllaGhiY3FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU1ODExMTcsImV4cCI6MjA5MTE1NzExN30.CoBQYzmR3ywiLyIMlkPkKfrbl5n5A1t_wBisWVu_eUU",
);
