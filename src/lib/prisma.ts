import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../prisma/generated/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: import.meta.env.DATABASE_URL }),
});

export default prisma;
