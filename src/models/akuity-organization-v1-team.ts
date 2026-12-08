import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1Team = {
  createTime?: Date;
  description?: string;
  memberCount?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1TeamSchema: Schema<AkuityOrganizationV1Team> =
  s.object<AkuityOrganizationV1Team>(
    {
      createTime: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      memberCount: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
