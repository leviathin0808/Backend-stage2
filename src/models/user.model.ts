import { PrismaClient, User } from "@prisma/client";

const prisma = new PrismaClient();

export const UserStore = {
  async findAll(): Promise<User[]> {
    return await prisma.user.findMany();
  },

  async findById(id: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { id },
    });
  },

  async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email },
    });
  },

  async create(
    userData: Omit<User, "id" | "createdAt">
  ): Promise<User> {
    return await prisma.user.create({
      data: userData,
    });
  },

  async update(
    id: string,
    updates: Partial<Omit<User, "id" | "createdAt">>
  ): Promise<User | null> {
    const existingUser = await prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) return null;

    return await prisma.user.update({
      where: { id },
      data: updates,
    });
  },
};