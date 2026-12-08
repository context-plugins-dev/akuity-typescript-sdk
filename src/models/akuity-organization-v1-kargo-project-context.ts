import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1KargoProjectContext = {
  instanceId?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KargoProjectContextSchema: Schema<AkuityOrganizationV1KargoProjectContext> =
  s.object<AkuityOrganizationV1KargoProjectContext>(
    {
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
