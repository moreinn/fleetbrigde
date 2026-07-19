import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import {
  createContract,
  getContract,
  getMyContracts,
  updateContractStatus,
} from "./contract.controller";
import {
  contractIdSchema,
  createContractSchema,
  updateContractStatusSchema,
} from "./contract.validation";

const router = Router();

router.post(
  "/",
  requireAuth,
  validate(createContractSchema),
  createContract
);

router.get(
  "/my",
  requireAuth,
  getMyContracts
);

router.get(
  "/:contractId",
  requireAuth,
  validate(contractIdSchema),
  getContract
);

router.patch(
  "/:contractId/status",
  requireAuth,
  validate(updateContractStatusSchema),
  updateContractStatus
);

export default router;
