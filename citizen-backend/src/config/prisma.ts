import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config'; // Make sure this is here!

// PASTE IT HERE
console.log("DB URL Check:", process.env.DATABASE_URL ? "Loaded" : "NOT LOADED");

const pool = new pg.Pool({ 
  connectionString: process.env.DATABASE_URL 
});

const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({ adapter });
