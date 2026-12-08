import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ArgoCdAppContext = {
  instanceId?: string;
  name?: string;
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ArgoCdAppContextSchema: Schema<AkuityOrganizationV1ArgoCdAppContext> =
  s.object<AkuityOrganizationV1ArgoCdAppContext>(
    {
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
