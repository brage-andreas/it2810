import { PrismaClient } from "@prisma/client";
import { DATABASE_URL } from "../env.ts";

const prisma = new PrismaClient({ datasourceUrl: DATABASE_URL });

export { prisma };
