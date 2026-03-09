import { PrismaClient, Role } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import bcrypt from 'bcryptjs'; // Using bcryptjs to match your login controller
import 'dotenv/config';

// 1. Setup the Driver Adapter for Prisma 7
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const password = 'password123';
  // Use 10 rounds to match your register logic
  const hashedPassword = await bcrypt.hash(password, 10);

  const admins = [
    { email: 'suresh.kumar@city.gov', name: 'Suresh Kumar', role: Role.ADMIN },
    { email: 'anjali.devi@city.gov', name: 'Anjali Devi', role: Role.ADMIN },
    { email: 'system.admin@city.gov', name: 'System Controller', role: Role.ADMIN },
  ];

  const officers = [
    { email: 'prakash.water@city.gov', name: 'Prakash Raj (Water)', role: Role.OFFICER },
    { email: 'vikram.roads@city.gov', name: 'Vikram Singh (Roads)', role: Role.OFFICER },
    { email: 'meena.waste@city.gov', name: 'Meena Iyer (Sanitation)', role: Role.OFFICER },
    { email: 'david.power@city.gov', name: 'David John (Power)', role: Role.OFFICER },
    { email: 'priya.health@city.gov', name: 'Dr. Priya (Health)', role: Role.OFFICER },
    { email: 'amit.parks@city.gov', name: 'Amit Verma (Parks)', role: Role.OFFICER },
    { email: 'rahul.security@city.gov', name: 'Rahul Bose (Security)', role: Role.OFFICER },
    { email: 'sara.education@city.gov', name: 'Sara Khan (Education)', role: Role.OFFICER },
    { email: 'kiran.tax@city.gov', name: 'Kiran Rao (Revenue)', role: Role.OFFICER },
    { email: 'arjun.fire@city.gov', name: 'Arjun Das (Fire Safety)', role: Role.OFFICER },
  ];

  const allUsers = [...admins, ...officers];

  console.log("🚀 Starting database seed...");

  for (const user of allUsers) {
    await prisma.user.upsert({
      where: { email: user.email.toLowerCase() }, // Ensure lowercase
      update: { 
        password: hashedPassword,
        name: user.name,
        role: user.role 
      },
      create: { 
        ...user, 
        email: user.email.toLowerCase(), 
        password: hashedPassword 
      },
    });
    console.log(`✅ Ready: ${user.email}`);
  }

  console.log('✨ All users created/updated with password: password123');
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end(); // Close the database connection pool
  });
