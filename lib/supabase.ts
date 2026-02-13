import { createClient } from "@supabase/supabase-js"

export const supabase = createClient(
  "https://beizcnlyeqpkgqtqjfsd.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJlaXpjbmx5ZXFwa2dxdHFqZnNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1Nzc2NzQsImV4cCI6MjA4MjE1MzY3NH0.eSfQ5ASvL4weGrZmigV5ROaNYJonRNmsOHwiRIFEcpI"
)
