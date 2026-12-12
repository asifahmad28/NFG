import { copyFileSync, existsSync } from "node:fs";
if (existsSync(".env.local")) {
  console.log(".env.local already exists; leaving it unchanged.");
} else {
  copyFileSync(".env.example", ".env.local");
  console.log("Created .env.local from .env.example. Open it and add your Supabase Project URL, Publishable key, and server-only Service Role key.");
}
