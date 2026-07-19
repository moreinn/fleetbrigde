import { ApplicationStatus, Prisma } from "@prisma/client";

import { prisma } from "../../database/prisma.client";
import { ContractStatus } from "./contract.validation";

export type ContractRecord = {
  id: string;
  applicationId: string;
  status: ContractStatus;
  terms: string | null;
  agreedAmount: Prisma.Decimal | null;
  startDate: Date | null;
  endDate: Date | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  applicantUserId: string;
  postOwnerUserId: string;
};

export type ApplicationForContract = {
  id: string;
  status: ApplicationStatus;
  applicantUserId: string;
  postOwnerUserId: string;
};

export type CreateContractData = {
  terms?: string;
  agreedAmount?: number;
  startDate?: Date;
  endDate?: Date;
};

class ContractRepository {
  async findApplicationForContract(
    applicationId: string
  ): Promise<ApplicationForContract | null> {
    const applications = await prisma.$queryRaw<ApplicationForContract[]>`
      SELECT
        a.id,
        a.status,
        a.applicant_user_id AS "applicantUserId",
        cp.user_id AS "postOwnerUserId"
      FROM applications a
      INNER JOIN posts p ON p.id = a.post_id
      INNER JOIN company_profiles cp ON cp.id = p.company_id
      WHERE a.id = ${applicationId}::uuid
        AND a.deleted_at IS NULL
        AND p.deleted_at IS NULL
      LIMIT 1
    `;

    return applications[0] ?? null;
  }

  async findByApplicationId(
    applicationId: string
  ): Promise<ContractRecord | null> {
    const contracts = await this.findManyByWhere(
      Prisma.sql`c.application_id = ${applicationId}::uuid`
    );

    return contracts[0] ?? null;
  }

  async findById(contractId: string): Promise<ContractRecord | null> {
    const contracts = await this.findManyByWhere(
      Prisma.sql`c.id = ${contractId}::uuid`
    );

    return contracts[0] ?? null;
  }

  async create(
    applicationId: string,
    data: CreateContractData
  ): Promise<ContractRecord> {
    const contracts = await prisma.$queryRaw<ContractRecord[]>`
      WITH inserted_contract AS (
        INSERT INTO contracts (
          application_id,
          status,
          terms,
          agreed_amount,
          start_date,
          end_date
        )
        VALUES (
          ${applicationId}::uuid,
          ${ContractStatus.PENDING},
          ${data.terms ?? null},
          ${data.agreedAmount ?? null},
          ${data.startDate ?? null},
          ${data.endDate ?? null}
        )
        RETURNING *
      )
      SELECT
        c.id,
        c.application_id AS "applicationId",
        c.status,
        c.terms,
        c.agreed_amount AS "agreedAmount",
        c.start_date AS "startDate",
        c.end_date AS "endDate",
        c.deleted_at AS "deletedAt",
        c.created_at AS "createdAt",
        c.updated_at AS "updatedAt",
        a.applicant_user_id AS "applicantUserId",
        cp.user_id AS "postOwnerUserId"
      FROM inserted_contract c
      INNER JOIN applications a ON a.id = c.application_id
      INNER JOIN posts p ON p.id = a.post_id
      INNER JOIN company_profiles cp ON cp.id = p.company_id
    `;

    return contracts[0];
  }

  async findMyContracts(userId: string): Promise<ContractRecord[]> {
    return this.findManyByWhere(
      Prisma.sql`(a.applicant_user_id = ${userId}::uuid OR cp.user_id = ${userId}::uuid)`
    );
  }

  async updateStatus(
    contractId: string,
    status: ContractStatus
  ): Promise<ContractRecord> {
    const contracts = await prisma.$queryRaw<ContractRecord[]>`
      WITH updated_contract AS (
        UPDATE contracts
        SET
          status = ${status},
          updated_at = NOW()
        WHERE id = ${contractId}::uuid
          AND deleted_at IS NULL
        RETURNING *
      )
      SELECT
        c.id,
        c.application_id AS "applicationId",
        c.status,
        c.terms,
        c.agreed_amount AS "agreedAmount",
        c.start_date AS "startDate",
        c.end_date AS "endDate",
        c.deleted_at AS "deletedAt",
        c.created_at AS "createdAt",
        c.updated_at AS "updatedAt",
        a.applicant_user_id AS "applicantUserId",
        cp.user_id AS "postOwnerUserId"
      FROM updated_contract c
      INNER JOIN applications a ON a.id = c.application_id
      INNER JOIN posts p ON p.id = a.post_id
      INNER JOIN company_profiles cp ON cp.id = p.company_id
    `;

    return contracts[0];
  }

  private async findManyByWhere(
    whereClause: Prisma.Sql
  ): Promise<ContractRecord[]> {
    return prisma.$queryRaw<ContractRecord[]>`
      SELECT
        c.id,
        c.application_id AS "applicationId",
        c.status,
        c.terms,
        c.agreed_amount AS "agreedAmount",
        c.start_date AS "startDate",
        c.end_date AS "endDate",
        c.deleted_at AS "deletedAt",
        c.created_at AS "createdAt",
        c.updated_at AS "updatedAt",
        a.applicant_user_id AS "applicantUserId",
        cp.user_id AS "postOwnerUserId"
      FROM contracts c
      INNER JOIN applications a ON a.id = c.application_id
      INNER JOIN posts p ON p.id = a.post_id
      INNER JOIN company_profiles cp ON cp.id = p.company_id
      WHERE c.deleted_at IS NULL
        AND ${whereClause}
      ORDER BY c.created_at DESC
    `;
  }
}

export default new ContractRepository();
