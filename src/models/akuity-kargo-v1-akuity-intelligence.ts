import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1AkuityIntelligence = {
  aiSupportEngineerEnabled?: boolean;
  allowedGroups?: string[];
  allowedUsernames?: string[];
  enabled?: boolean;
  modelVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1AkuityIntelligenceSchema: Schema<AkuityKargoV1AkuityIntelligence> =
  s.object<AkuityKargoV1AkuityIntelligence>(
    {
      aiSupportEngineerEnabled: s.optional(s.boolean()),
      allowedGroups: s.optional(s.array(s.string())),
      allowedUsernames: s.optional(s.array(s.string())),
      enabled: s.optional(s.boolean()),
      modelVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
