import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 10);
  const clientPassword = await bcrypt.hash("angel123", 10);

  // 1. Seed Users
  await prisma.user.upsert({
    where: { email: "romy.duid@gmail.com" },
    update: {},
    create: {
      name: "Romy (Tan Studio)",
      email: "romy.duid@gmail.com",
      password: adminPassword,
      role: Role.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: "angel@client.com" },
    update: {},
    create: {
      name: "Angel Perez",
      email: "angel@client.com",
      password: clientPassword,
      role: Role.CLIENT,
    },
  });

  // 2. Seed 6 Categories + Services + Milestones
  const categories = [
    {
      name: "Logo & Identity",
      slug: "logo-identity",
      defaultMilestones: [
        { title: "Brief & Research", percentage: 20 },
        { title: "Initial Concepts", percentage: 40 },
        { title: "Revisions", percentage: 70 },
        { title: "Final Polish", percentage: 90 },
        { title: "Handover", percentage: 100 },
      ],
      services: [
        { name: "Logo Design", priceMin: 249, priceMax: 1299 },
        { name: "Logo & Brand Guide", priceMin: 429, priceMax: 1499 },
        { name: "Logo & Business Card", priceMin: 449, priceMax: 1499 },
        { name: "Brand Identity Pack", priceMin: 599, priceMax: 1699 },
        { name: "Logo & Social Media Pack", priceMin: 399, priceMax: 1399 },
      ],
    },
    {
      name: "Web & App",
      slug: "web-app",
      defaultMilestones: [
        { title: "Wireframe", percentage: 15 },
        { title: "UI Design", percentage: 40 },
        { title: "Dev / Prototype", percentage: 70 },
        { title: "QA & Revision", percentage: 90 },
        { title: "Launch / Files", percentage: 100 },
      ],
      services: [
        { name: "Landing Page Design", priceMin: 599, priceMax: 1499 },
        { name: "Website Design", priceMin: 899, priceMax: 2999 },
        { name: "App UI/UX Design", priceMin: 799, priceMax: 2499 },
        { name: "Custom Theme / Dev", priceMin: 999, priceMax: 2999 },
        { name: "Social & Banner Assets", priceMin: 299, priceMax: 899 },
      ],
    },
    {
      name: "Business & Advertising",
      slug: "business-advertising",
      defaultMilestones: [
        { title: "Layout Draft", percentage: 25 },
        { title: "Visual Design", percentage: 60 },
        { title: "Print / Format Check", percentage: 85 },
        { title: "Print-Ready Files", percentage: 100 },
      ],
      services: [
        { name: "Flyer / Brochure / Print", priceMin: 199, priceMax: 599 },
        { name: "Poster & Signage", priceMin: 199, priceMax: 699 },
        { name: "Vehicle Wrap / Livery", priceMin: 399, priceMax: 899 },
        { name: "Pitch Deck / PPT", priceMin: 299, priceMax: 799 },
        { name: "Menu & Email Design", priceMin: 199, priceMax: 499 },
      ],
    },
    {
      name: "Clothing & Merchandise",
      slug: "clothing-merchandise",
      defaultMilestones: [
        { title: "Sketch & Concept", percentage: 25 },
        { title: "Artwork & Mockup", percentage: 60 },
        { title: "Color Separation / Prep", percentage: 85 },
        { title: "Production Files", percentage: 100 },
      ],
      services: [
        { name: "T-Shirt Design", priceMin: 199, priceMax: 599 },
        { name: "Apparel & Hoodie", priceMin: 249, priceMax: 699 },
        { name: "Custom Merchandise", priceMin: 199, priceMax: 599 },
        { name: "Mug / Cup / Sticker", priceMin: 199, priceMax: 449 },
      ],
    },
    {
      name: "Art & Illustration",
      slug: "art-illustration",
      defaultMilestones: [
        { title: "Rough Sketch", percentage: 20 },
        { title: "Lineart / 3D Blockout", percentage: 50 },
        { title: "Coloring / Render", percentage: 80 },
        { title: "High-Res & Source", percentage: 100 },
      ],
      services: [
        { name: "Custom Illustration", priceMin: 299, priceMax: 1199 },
        { name: "Character / Mascot", priceMin: 399, priceMax: 1499 },
        { name: "3D Visuals & Render", priceMin: 449, priceMax: 1499 },
        { name: "Card & Invitation", priceMin: 199, priceMax: 599 },
      ],
    },
    {
      name: "Packaging & Label",
      slug: "packaging-label",
      defaultMilestones: [
        { title: "Die-line & Layout", percentage: 20 },
        { title: "Concept & 3D Mockup", percentage: 50 },
        { title: "Revisions", percentage: 80 },
        { title: "Print-Ready Die-line", percentage: 100 },
      ],
      services: [
        { name: "Product Packaging", priceMin: 349, priceMax: 1499 },
        { name: "Product Label", priceMin: 299, priceMax: 1199 },
        { name: "Box / Pouch & Die-line", priceMin: 399, priceMax: 1699 },
      ],
    },
  ];

  for (const cat of categories) {
    const existing = await prisma.category.findUnique({ where: { slug: cat.slug } });
    if (!existing) {
      await prisma.category.create({
        data: {
          name: cat.name,
          slug: cat.slug,
          defaultMilestones: cat.defaultMilestones,
          services: { create: cat.services },
        },
      });
    }
  }

  console.log("Seed selesai: Admin, Angel, dan 6 kategori siap.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });