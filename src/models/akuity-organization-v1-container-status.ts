import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1ContainerStatus = {
  ContainerStatusUnspecified: "CONTAINER_STATUS_UNSPECIFIED",
  ContainerStatusRunning: "CONTAINER_STATUS_RUNNING",
  ContainerStatusError: "CONTAINER_STATUS_ERROR",
  ContainerStatusCompleted: "CONTAINER_STATUS_COMPLETED",
  ContainerStatusPending: "CONTAINER_STATUS_PENDING",
} as const;
export type AkuityOrganizationV1ContainerStatus =
  | (typeof AkuityOrganizationV1ContainerStatus)[keyof typeof AkuityOrganizationV1ContainerStatus]
  | (string & {});

export const akuityOrganizationV1ContainerStatusSchema: EnumSchema<AkuityOrganizationV1ContainerStatus> =
  s.enumOf<AkuityOrganizationV1ContainerStatus>(AkuityOrganizationV1ContainerStatus);
