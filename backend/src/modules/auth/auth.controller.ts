import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { successResponse } from "../../core/responses/api-response";
import { AuthService } from "./auth.service";
import { LoginInput, LogoutInput, RefreshTokenInput, RegisterInput } from "./auth.types";

export class AuthController {
  constructor(private readonly authService = new AuthService()) {}

  register = async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.register(req.body as RegisterInput);

    res
      .status(StatusCodes.CREATED)
      .json(successResponse("Registration successful", result, { requestId: res.locals.requestId }));
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.login(req.body as LoginInput);

    res
      .status(StatusCodes.OK)
      .json(successResponse("Login successful", result, { requestId: res.locals.requestId }));
  };

  refreshToken = async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.refreshToken(req.body as RefreshTokenInput);

    res
      .status(StatusCodes.OK)
      .json(successResponse("Token refreshed", result, { requestId: res.locals.requestId }));
  };

  logout = async (req: Request, res: Response): Promise<void> => {
    await this.authService.logout(req.body as LogoutInput);

    res
      .status(StatusCodes.OK)
      .json(successResponse("Logout successful", null, { requestId: res.locals.requestId }));
  };

  me = async (req: Request, res: Response): Promise<void> => {
    const user = await this.authService.getCurrentUser(req.user!.id);

    res
      .status(StatusCodes.OK)
      .json(successResponse("Current user fetched", user, { requestId: res.locals.requestId }));
  };
}
