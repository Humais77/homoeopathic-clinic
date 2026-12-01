import "dotenv/config";
import { prisma } from "@/src/lib/prisma";

console.log("DATABASE_URL exists:", !!process.env.DATABASE_URL);

const treatments = [
  'Hair Fall',
  'Skin Issues',
  'Digestive Problems',
  'Stress & Anxiety',
  'Chronic Conditions',
  "Women's Health",
  'General Consultation',
  'Diabetes',
  'Blood Pressure',
  'Psoriasis',
  'Migraine',
  'Allergy',
  'Thyroid',
  'Kidney Problems',
  'Liver Diseases',
  'Male Infertility',
  'Female Infertility',
  'PCOS',
  'Joint Pain',
  'Arthritis',
  "Children's Diseases",
  'Asthma',
  'Weight Loss',
];

async function main() {
  console.log('🌱 Seeding treatments...');

  for (const name of treatments) {
    const existing = await prisma.treatment.findFirst({
      where: { name },
    });

    if (existing) continue;

    await prisma.treatment.create({
      data: {
        name,
        isActive: true,
        // If you want the seed to also populate slug, do it here:
        // slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      },
    });
  }

  console.log(`✅ ${treatments.length} treatments seeded successfully!`);
}

main()
  .catch((error) => {
    console.error('❌ Error seeding treatments:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });