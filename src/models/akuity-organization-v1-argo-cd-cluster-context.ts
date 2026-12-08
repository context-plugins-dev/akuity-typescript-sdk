import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ArgoCdClusterContext = {
  clusterId?: string;
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ArgoCdClusterContextSchema: Schema<AkuityOrganizationV1ArgoCdClusterContext> =
  s.object<AkuityOrganizationV1ArgoCdClusterContext>(
    {
      clusterId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
