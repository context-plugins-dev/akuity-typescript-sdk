import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AkuityIntelligenceExtension = {
  aiSupportEngineerEnabled?: boolean;
  allowedGroups?: string[];
  allowedUsernames?: string[];
  enabled?: boolean;
  modelVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AkuityIntelligenceExtensionSchema: Schema<AkuityArgocdV1AkuityIntelligenceExtension> =
  s.object<AkuityArgocdV1AkuityIntelligenceExtension>(
    {
      aiSupportEngineerEnabled: s.optional(s.boolean()),
      allowedGroups: s.optional(s.array(s.string())),
      allowedUsernames: s.optional(s.array(s.string())),
      enabled: s.optional(s.boolean()),
      modelVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
