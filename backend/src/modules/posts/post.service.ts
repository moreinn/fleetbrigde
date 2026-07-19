import { Prisma, Post, PostStatus, PostType, UserRole } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import { AppError } from "../../core/errors/AppError";
import { ErrorCode } from "../../core/constants/error-codes.constant";
import postRepository from "./post.repository";

interface PostFilters {
  city?: string;
  state?: string;
  type?: PostType;
  status?: PostStatus;
}

interface CreatePostInput {
  type: PostType;
  title: string;
  description: string;
  quantity?: number;
  city: string;
  state: string;
  offeredAmount?: number | null;
  startDate?: Date;
  expiryDate?: Date;
}

interface UpdatePostInput {
  type?: PostType;
  status?: PostStatus;
  title?: string;
  description?: string;
  quantity?: number;
  city?: string;
  state?: string;
  offeredAmount?: number | null;
  startDate?: Date;
  expiryDate?: Date;
}

class PostService {
  private async getCompany(userId: string) {
    const company = await postRepository.findCompanyByUserId(userId);

    if (!company) {
      throw new AppError(
        "Company profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return company;
  }

  private validateCreatePermission(userRole: UserRole) {
    if (userRole !== UserRole.COMPANY) {
      throw new AppError(
        "Only companies can create posts",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }
  }

  async createPost(
    userId: string,
    input: CreatePostInput,
    userRole: UserRole
  ): Promise<Post> {
    this.validateCreatePermission(userRole);

    const company = await this.getCompany(userId);

    const post = await postRepository.create(company.id, {
      type: input.type,
      title: input.title,
      description: input.description,
      quantity: input.quantity,
      city: input.city,
      state: input.state,
      offeredAmount: input.offeredAmount === undefined ? null : input.offeredAmount,
      startDate: input.startDate,
      expiryDate: input.expiryDate,
      status: PostStatus.DRAFT,
    });

    return post;
  }

  async getPost(postId: string): Promise<Post> {
    const post = await postRepository.findById(postId);

    if (!post) {
      throw new AppError(
        "Post not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    // Check if post is expired
    if (post.expiryDate && post.expiryDate < new Date()) {
      throw new AppError(
        "Post has expired",
        StatusCodes.GONE,
        ErrorCode.NOT_FOUND
      );
    }

    return post;
  }

  async getAllPosts(
    filters: PostFilters,
    limit: number = 20,
    offset: number = 0
  ) {
    return postRepository.findAll(filters, { limit, offset });
  }

  async getPostsByCompany(
    userId: string,
    limit: number = 20,
    offset: number = 0
  ) {
    const company = await this.getCompany(userId);
    return postRepository.findByCompanyId(company.id, { limit, offset });
  }

  async updatePost(
    userId: string,
    postId: string,
    input: UpdatePostInput,
    userRole: UserRole
  ): Promise<Post> {
    this.validateCreatePermission(userRole);

    const company = await this.getCompany(userId);
    const post = await postRepository.findByIdAndOwner(postId, company.id);

    if (!post) {
      throw new AppError(
        "Post not found or you don't have permission to update it",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    const updateData: Prisma.PostUpdateInput = {};
    if (input.type !== undefined) updateData.type = input.type;
    if (input.status !== undefined) updateData.status = input.status;
    if (input.title !== undefined) updateData.title = input.title;
    if (input.description !== undefined) updateData.description = input.description;
    if (input.quantity !== undefined) updateData.quantity = input.quantity;
    if (input.city !== undefined) updateData.city = input.city;
    if (input.state !== undefined) updateData.state = input.state;
    if (input.offeredAmount !== undefined) {
      updateData.offeredAmount = input.offeredAmount;
    }
    if (input.startDate !== undefined) updateData.startDate = input.startDate;
    if (input.expiryDate !== undefined) updateData.expiryDate = input.expiryDate;

    return postRepository.update(postId, updateData);
  }

  async deletePost(userId: string, postId: string): Promise<Post> {
    const company = await this.getCompany(userId);
    const post = await postRepository.findByIdAndOwner(postId, company.id);

    if (!post) {
      throw new AppError(
        "Post not found or you don't have permission to delete it",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return postRepository.delete(postId);
  }
}

export default new PostService();
