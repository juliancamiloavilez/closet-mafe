import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://mpbjviwanwwlvgamwjpb.supabase.co";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wYmp2aXdhbnd3bHZnYW13anBiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzNzk4OTgsImV4cCI6MjA5Mzk1NTg5OH0.4gKI2iyGlzDA1VSTVa7oypoFEYgowjiZTUkYM3nXse8";

export const supabase = createClient(supabaseUrl, supabaseKey);