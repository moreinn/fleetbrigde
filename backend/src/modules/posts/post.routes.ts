import { Router } from "express";
import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import {
  createPost,
  getPost,
  getAllPosts,
  getCompanyPosts,
  updatePost,
  deletePost,
} from "./post.controller";
import {
  createPostSchema,
  updatePostSchema,
  getPostSchema,
  deletePostSchema,
  getPostsSchema,
  getCompanyPostsSchema,
} from "./post.validation";

const postRouter = Router();

// Public endpoints
postRouter.get(
  "/",
  validate(getPostsSchema),
  getAllPosts
);

// Protected endpoints (require authentication)
postRouter.post(
  "/",
  requireAuth,
  validate(createPostSchema),
  createPost
);

postRouter.get(
  "/company/my-posts",
  requireAuth,
  validate(getCompanyPostsSchema),
  getCompanyPosts
);

postRouter.get(
  "/:postId",
  validate(getPostSchema),
  getPost
);

postRouter.patch(
  "/:postId",
  requireAuth,
  validate(updatePostSchema),
  updatePost
);

export const postDeleteRouter = Router();
postDeleteRouter.delete(
  "/:postId",
  requireAuth,
  validate(deletePostSchema),
  deletePost
);

export default postRouter;
