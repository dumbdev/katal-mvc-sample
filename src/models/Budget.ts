import { PrismaClient, Period } from '@prisma/client';
const prisma = new PrismaClient();

export type { Period };

export const BudgetModel = prisma.budget;