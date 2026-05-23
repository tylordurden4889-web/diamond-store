import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { categories } from "../src/data/categories";
import { products } from "../src/data/products";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding MAISON database...");

  // ---------- Admin user ----------
  const adminPassword = await bcrypt.hash("admin1234", 12);
  await prisma.user.upsert({
    where: { email: "admin@maison.lk" },
    update: {},
    create: {
      email: "admin@maison.lk",
      name: "MAISON Admin",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // ---------- Categories ----------
  for (const c of categories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, image: c.image, description: c.description },
      create: { id: c.id, slug: c.slug, name: c.name, image: c.image, description: c.description },
    });
  }

  // ---------- Products ----------
  for (const p of products) {
    const category = await prisma.category.findUnique({ where: { slug: p.categorySlug } });
    if (!category) continue;
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        id: p.id,
        sku: p.sku,
        name: p.name,
        slug: p.slug,
        description: p.description,
        material: p.material ?? null,
        careInfo: p.careInfo ?? null,
        price: p.price,
        compareAt: p.compareAt ?? null,
        currency: p.currency,
        images: p.images,
        categoryId: category.id,
        tags: p.tags,
        gender: p.gender,
        collection: p.collection,
        featured: !!p.featured,
        trending: !!p.trending,
        newArrival: !!p.newArrival,
        bestSeller: !!p.bestSeller,
        flashSale: !!p.flashSale,
        rating: p.rating,
        ratingCount: p.ratingCount,
        variants: {
          create: p.variants.map((v) => ({
            sku: v.sku,
            size: v.size,
            color: v.color,
            colorHex: v.colorHex,
            stock: v.stock,
          })),
        },
      },
    });
  }

  // ---------- Sample coupons ----------
  await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: { code: "WELCOME10", type: "PERCENT", value: 10, minSubtotal: 0, active: true },
  });
  await prisma.coupon.upsert({
    where: { code: "FREESHIP" },
    update: {},
    create: { code: "FREESHIP", type: "FREESHIP", value: 0, minSubtotal: 0, active: true },
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
