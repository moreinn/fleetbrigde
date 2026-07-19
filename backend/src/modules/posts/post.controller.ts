import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import postService from "./post.service";
import { asyncHandler } from "../../core/utils/async-handler";
import { successResponse } from "../../core/responses/api-response";
import {
  CreatePostInput,
  GetCompanyPostsQuery,
  GetPostsQuery,
  UpdatePostInput,
} from "./post.validation";

export const createPost = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const input = req.body as CreatePostInput;

    const post = await postService.createPost(
      userId,
      input,
      userRole
    );

    res.status(StatusCodes.CREATED).json(
      successResponse("Post created successfully", post)
    );
  }
);

export const getPost = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { postId } = req.params;

    const post = await postService.getPost(postId);

    res.status(StatusCodes.OK).json(
      successResponse("Post retrieved successfully", post)
    );
  }
);

export const getAllPosts = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { limit, offset, ...filters } = req.query as unknown as GetPostsQuery;

    const result = await postService.getAllPosts(filters, limit, offset);

    res.status(StatusCodes.OK).json(
      successResponse("Posts retrieved successfully", result)
    );
  }
);

export const getCompanyPosts = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const userId = req.user!.id;
    const { limit, offset } = req.query as unknown as GetCompanyPostsQuery;

    const result = await postService.getPostsByCompany(userId, limit, offset);

    res.status(StatusCodes.OK).json(
      successResponse("Company posts retrieved successfully", result)
    );
  }
);

export const updatePost = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const { postId } = req.params;
    const input = req.body as UpdatePostInput;

    const post = await postService.updatePost(
      userId,
      postId,
      input,
      userRole
    );

    res.status(StatusCodes.OK).json(
      successResponse("Post updated successfully", post)
    );
  }
);

export const deletePost = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const userId = req.user!.id;
    const { postId } = req.params;

    const post = await postService.deletePost(userId, postId);

    res.status(StatusCodes.OK).json(
      successResponse("Post deleted successfully", post)
    );
  }
);
