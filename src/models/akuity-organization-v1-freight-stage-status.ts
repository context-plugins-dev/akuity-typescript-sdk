import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1FreightStageStatus = {
  exists?: boolean;
  rolledBack?: boolean;
  stage?: string;
  verified?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1FreightStageStatusSchema: Schema<AkuityOrganizationV1FreightStageStatus> =
  s.object<AkuityOrganizationV1FreightStageStatus>(
    {
      exists: s.optional(s.boolean()),
      rolledBack: s.optional(s.boolean()),
      stage: s.optional(s.string()),
      verified: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
