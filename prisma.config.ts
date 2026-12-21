import { PrismaPg } from "@prisma/adapter-pg";
import { defineConfig } from "prisma/config";

// js engine so migrate runs in the runtime image, which has no openssl for the rust schema engine
export default defineConfig({
  experimental: { adapter: true },
  adapter: async () => new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});
