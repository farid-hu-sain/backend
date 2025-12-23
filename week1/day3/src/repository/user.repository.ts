import type {  Prisma, PrismaClient, User } from "../generated/client";

export interface IUserRepository {
    list(
        skip: number,
        take: number,
        where: Prisma.UserWhereInput,
        orderBy: Prisma.UserOrderByWithRelationInput
    ): Promise<User[]>;
    countAll(where: Prisma.UserWhereInput): Promise<number>;
    findById(id: number): Promise<User | null>;
    create(data: Prisma.UserCreateInput): Promise<User>;
    update(id: number, data: Prisma.UserUpdateInput): Promise<User>;
    softDelete(id: number): Promise<User>
}

export class UserRepository implements IUserRepository {
    constructor(private prisma: PrismaClient) { }

    async list(
        skip: number,
        take: number,
        where: Prisma.UserWhereInput,
        orderBy: Prisma.UserOrderByWithRelationInput
    ): Promise<User[]> {
        return await this.prisma.user.findMany({
            skip,
            take,
            where,
            orderBy,
            include: { 
                orders: true,
                profile: true
             }
        })
    }

    async countAll(where: Prisma.UserWhereInput): Promise<number> {
        return await this.prisma.user.count({ where })
    }

    async findById(id: number): Promise<User | null> {
        return await this.prisma.user.findUnique({
            where: {
                id,
                deletedAt: null,
            },
            include: {
                profile: true,
                orders: true
            }
        })
    }

    async create(data: Prisma.UserCreateInput): Promise<User> {
        return await this.prisma.user.create({ data })
    }

    async update(id: number, data: Prisma.UserUpdateInput): Promise<User> {
        return await this.prisma.user.update({
            where: {
                id,
                deletedAt: null,
            },
            data
        })
    }

    async softDelete(id: number): Promise<User> {
        return await this.prisma.user.update({
            where: {
                id,
                deletedAt: null,
            },
            data: {
                deletedAt: new Date()
            }
        })
    }
}