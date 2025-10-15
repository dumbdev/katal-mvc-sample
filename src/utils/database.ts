import { PrismaClient } from '@prisma/client';

class Database {
  private static instance: Database;
  private prisma: PrismaClient;

  private constructor() {
    this.prisma = new PrismaClient();
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public getClient(): PrismaClient {
    return this.prisma;
  }

  public async connect(): Promise<void> {
    // Prisma connects automatically, but you can test connection here
    await this.prisma.$connect();
    console.log('Database connected');
  }

  public async disconnect(): Promise<void> {
    await this.prisma.$disconnect();
    console.log('Database disconnected');
  }
}

export default Database;

