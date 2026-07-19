import { Prisma, PostStatus, PostType } from "@prisma/client";
import { prisma } from "../../database/prisma.client";

interface PostFilters {
  city?: string;
  state?: string;
  type?: PostType;
  status?: PostStatus;
}

interface PaginationOptions {
  limit: number;
  offset: number;
}

class PostRepository {
  async findCompanyByUserId(userId: string) {
    return prisma.companyProfile.findFirst({
      where: {
        userId,
        deletedAt: null,
      },
    });
  }

  async create(companyId: string, data: Prisma.PostCreateWithoutCompanyInput) {
    return prisma.post.create({
      data: {
        ...data,
        company: {
          connect: {
            id: companyId,
          },
        },
      },
      include: {
        company: true,
      },
    });
  }

  async findById(id: string) {
    return prisma.post.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: {
        company: true,
      },
    });
  }

  async findByIdAndOwner(id: string, companyId: string) {
    return prisma.post.findFirst({
      where: {
        id,
        companyId,
        deletedAt: null,
      },
      include: {
        company: true,
      },
    });
  }

  async findAll(
    filters: PostFilters,
    pagination: PaginationOptions
  ) {
    const where: Prisma.PostWhereInput = {
      deletedAt: null,
      status: "ACTIVE",
      OR: [
        { expiryDate: null },
        { expiryDate: { gt: new Date() } },
      ],
    };

    if (filters.city) {
      where.city = { contains: filters.city, mode: "insensitive" };
    }
    if (filters.state) {
      where.state = { contains: filters.state, mode: "insensitive" };
    }
    if (filters.type) {
      where.type = filters.type;
    }
    if (filters.status) {
      where.status = filters.status;
    }

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        include: {
          company: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: pagination.limit,
        skip: pagination.offset,
      }),
      prisma.post.count({ where }),
    ]);

    return {
      posts,
      total,
      page: Math.floor(pagination.offset / pagination.limit) + 1,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit),
    };
  }

  async findByCompanyId(
    companyId: string,
    pagination: PaginationOptions
  ) {
    const where: Prisma.PostWhereInput = {
      companyId,
      deletedAt: null,
    };

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        include: {
          company: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: pagination.limit,
        skip: pagination.offset,
      }),
      prisma.post.count({ where }),
    ]);

    return {
      posts,
      total,
      page: Math.floor(pagination.offset / pagination.limit) + 1,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit),
    };
  }

  async update(id: string, data: Prisma.PostUpdateInput) {
    return prisma.post.update({
      where: { id },
      data,
      include: {
        company: true,
      },
    });
  }

  async delete(id: string) {
    return prisma.post.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
      include: {
        company: true,
      },
    });
  }
}

export default new PostRepository();
