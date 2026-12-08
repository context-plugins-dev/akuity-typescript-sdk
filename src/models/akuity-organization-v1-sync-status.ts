import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1SyncStatus = {
  SyncStatusUnspecified: "SYNC_STATUS_UNSPECIFIED",
  SyncStatusSynced: "SYNC_STATUS_SYNCED",
  SyncStatusOutOfSync: "SYNC_STATUS_OUT_OF_SYNC",
  SyncStatusUnknown: "SYNC_STATUS_UNKNOWN",
} as const;
export type AkuityOrganizationV1SyncStatus =
  | (typeof AkuityOrganizationV1SyncStatus)[keyof typeof AkuityOrganizationV1SyncStatus]
  | (string & {});

export const akuityOrganizationV1SyncStatusSchema: EnumSchema<AkuityOrganizationV1SyncStatus> =
  s.enumOf<AkuityOrganizationV1SyncStatus>(AkuityOrganizationV1SyncStatus);
