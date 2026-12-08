import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ResourceId = {
  apiVersion?: string;
  kind?: string;
  name?: string;
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ResourceIdSchema: Schema<AkuityOrganizationV1ResourceId> =
  s.object<AkuityOrganizationV1ResourceId>(
    {
      apiVersion: s.optional(s.string()),
      kind: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
