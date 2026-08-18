import prisma from "../config/prisma";
import { Prisma, User } from "@prisma/client";

type UserSelect = {
  id: true;
  email: true;
  phone: true;
  firstName: true;
  lastName: true;
  avatar: true;
  role: true;
  status: true;
  isActive: true;
  isApproved: true;
  isEmailVerified: true;
  isPhoneVerified: true;
  createdAt: true;
  tenantId: true;
};

const defaultSelect: UserSelect = {
  id: true,
  email: true,
  phone: true,
  firstName: true,
  lastName: true,
  avatar: true,
  role: true,
  status: true,
  isActive: true,
  isApproved: true,
  isEmailVerified: true,
  isPhoneVerified: true,
  createdAt: true,
  tenantId: true,
};

export const userRepository = {
  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: defaultSelect,
    });
  },

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  },

  async findByPhone(phone: string) {
    return prisma.user.findUnique({
      where: { phone },
    });
  },

  async create(data: Prisma.UserCreateInput) {
    return prisma.user.create({
      data,
      select: defaultSelect,
    });
  },

  async update(id: string, data: Prisma.UserUpdateInput) {
    return prisma.user.update({
      where: { id },
      data,
      select: defaultSelect,
    });
  },

  async findMany(params: {
    where?: Prisma.UserWhereInput;
    skip?: number;
    take?: number;
    orderBy?: Prisma.UserOrderByWithRelationInput;
  }) {
    const { where, skip, take, orderBy } = params;
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take,
        orderBy,
        select: defaultSelect,
      }),
      prisma.user.count({ where }),
    ]);
    return { users, total };
  },

  async delete(id: string) {
    return prisma.user.delete({ where: { id } });
  },

  async count(where?: Prisma.UserWhereInput) {
    return prisma.user.count({ where });
  },
};
