import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1SyncOperationField = {
  SyncOperationFieldUnspecified: "SYNC_OPERATION_FIELD_UNSPECIFIED",
  SyncOperationFieldApps: "SYNC_OPERATION_FIELD_APPS",
  SyncOperationFieldProjects: "SYNC_OPERATION_FIELD_PROJECTS",
  SyncOperationFieldInitiators: "SYNC_OPERATION_FIELD_INITIATORS",
  SyncOperationFieldRepos: "SYNC_OPERATION_FIELD_REPOS",
  SyncOperationFieldInstanceNames: "SYNC_OPERATION_FIELD_INSTANCE_NAMES",
} as const;
export type AkuityArgocdV1SyncOperationField =
  | (typeof AkuityArgocdV1SyncOperationField)[keyof typeof AkuityArgocdV1SyncOperationField]
  | (string & {});

export const akuityArgocdV1SyncOperationFieldSchema: EnumSchema<AkuityArgocdV1SyncOperationField> =
  s.enumOf<AkuityArgocdV1SyncOperationField>(AkuityArgocdV1SyncOperationField);
