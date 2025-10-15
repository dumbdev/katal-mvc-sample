import { PrismaClient, CategoryType } from '@prisma/client';
const prisma = new PrismaClient();

export type { CategoryType };

export const CategoryModel = prisma.category;

export interface Category {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  type: CategoryType;
  parentCategoryId?: string;
  isDefault: boolean;
  userId?: string;
  createdAt: Date;
  updatedAt: Date;
}
