import Database from './database';
import { PrismaClient, CategoryType } from '@prisma/client';

const prisma: PrismaClient = Database.getInstance().getClient();

async function seedCategories() {
  const categories = [
    { name: 'Food', icon: 'restaurant', color: '#FF7043', type: CategoryType.expense, isDefault: true },
    { name: 'Transport', icon: 'directions_bus', color: '#29B6F6', type: CategoryType.expense, isDefault: true },
    { name: 'Utilities', icon: 'flash_on', color: '#FFA726', type: CategoryType.expense, isDefault: true },
    { name: 'Salary', icon: 'attach_money', color: '#66BB6A', type: CategoryType.income, isDefault: true },
    { name: 'Investment', icon: 'trending_up', color: '#AB47BC', type: CategoryType.income, isDefault: true }
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: {},
      create: category
    });
  }
  console.log('Default categories seeded');
}

seedCategories()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
