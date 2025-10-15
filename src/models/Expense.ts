import { PrismaClient, PaymentMethod } from '@prisma/client';
import {Category} from "./Category";
const prisma = new PrismaClient();

export type { PaymentMethod };

export const ExpenseModel = prisma.expense;

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  category: Category;
  description: string;
  date: Date;
  paymentMethod: PaymentMethod;
  createdAt: Date;
}