import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1SyncOperationGroupField = {
  SyncOperationGroupFieldUnspecified: "SYNC_OPERATION_GROUP_FIELD_UNSPECIFIED",
  SyncOperationGroupFieldApps: "SYNC_OPERATION_GROUP_FIELD_APPS",
  SyncOperationGroupFieldProjects: "SYNC_OPERATION_GROUP_FIELD_PROJECTS",
  SyncOperationGroupFieldInitiators: "SYNC_OPERATION_GROUP_FIELD_INITIATORS",
  SyncOperationGroupFieldInstanceNames: "SYNC_OPERATION_GROUP_FIELD_INSTANCE_NAMES",
  SyncOperationGroupFieldStatus: "SYNC_OPERATION_GROUP_FIELD_STATUS",
} as const;
export type AkuityArgocdV1SyncOperationGroupField =
  | (typeof AkuityArgocdV1SyncOperationGroupField)[keyof typeof AkuityArgocdV1SyncOperationGroupField]
  | (string & {});

export const akuityArgocdV1SyncOperationGroupFieldSchema: EnumSchema<AkuityArgocdV1SyncOperationGroupField> =
  s.enumOf<AkuityArgocdV1SyncOperationGroupField>(AkuityArgocdV1SyncOperationGroupField);
