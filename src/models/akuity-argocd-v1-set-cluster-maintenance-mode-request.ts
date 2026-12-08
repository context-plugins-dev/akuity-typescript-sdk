import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1SetClusterMaintenanceModeRequest = {
  allClusters?: boolean;
  clusterNames?: string[];
  expiry?: Date;
  instanceId?: string;
  maintenanceMode?: boolean;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SetClusterMaintenanceModeRequestSchema: Schema<AkuityArgocdV1SetClusterMaintenanceModeRequest> =
  s.object<AkuityArgocdV1SetClusterMaintenanceModeRequest>(
    {
      allClusters: s.optional(s.boolean()),
      clusterNames: s.optional(s.array(s.string())),
      expiry: s.optional(s.dateTime()),
      instanceId: s.optional(s.string()),
      maintenanceMode: s.optional(s.boolean()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
