import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const seedProduct = async () => {
    const data = [
        {
            name: "Elektronik",
        },
        {
            name: "Fashion Pria",
        },
        {
            name: "Fashion Wanita",
        },
        {
            name: "Kesehatan",
        },
        {
            name: "Kecantikan",
        },
        {
            name: "Rumah Tangga",
        },
        {
            name: "Olahraga",
        },
        {
            name: "Otomotif",
        },
        {
            name: "Makanan & Minuman",
        },
        {
            name: "Bayi & Anak",
        },
    ];
    

    await prisma.product.createMany({
        data: data
    });
}

export default seedProduct;