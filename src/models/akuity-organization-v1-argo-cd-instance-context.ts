import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ArgoCdInstanceContext = {
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ArgoCdInstanceContextSchema: Schema<AkuityOrganizationV1ArgoCdInstanceContext> =
  s.object<AkuityOrganizationV1ArgoCdInstanceContext>(
    {
      instanceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
