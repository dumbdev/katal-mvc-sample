import { PrismaClient, Role } from '@prisma/client';
const prisma = new PrismaClient();

export type { Role };

export const UserModel = prisma.user;

export interface User {
  id: string;
  email: string;
  role: Role;
}