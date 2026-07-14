import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const password = await bcrypt.hash('admin123', 10);

    await prisma.user.upsert({
        where: {
            email: 'admin@mail.com',
        },
        update: {},
        create: {
            name: 'Administrator',
            email: 'admin@mail.com',
            password,
            role: 'ADMIN',
        },
    });
}

main()
    .finally(() => prisma.$disconnect());