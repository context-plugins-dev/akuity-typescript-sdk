import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AiTool = {
  availabilityRequirements?: string[];
  description?: string;
  displayName?: string;
  mutable?: boolean;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiToolSchema: Schema<AkuityOrganizationV1AiTool> =
  s.object<AkuityOrganizationV1AiTool>(
    {
      availabilityRequirements: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      displayName: s.optional(s.string()),
      mutable: s.optional(s.boolean()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
