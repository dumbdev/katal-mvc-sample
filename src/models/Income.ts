import { PrismaClient, RecurringFrequency } from '@prisma/client';
const prisma = new PrismaClient();

export type { RecurringFrequency };

export const IncomeModel = prisma.income;

export interface Income {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  source: string;
  category: string;
  description: string;
  date: Date;
  isRecurring: boolean;
  recurringFrequency?: RecurringFrequency;
  createdAt: Date;
  updatedAt: Date;
}
