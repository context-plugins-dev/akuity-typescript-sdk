import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1AkuityIntelligenceSchema,
  type AkuityKargoV1AkuityIntelligence,
} from "./akuity-kargo-v1-akuity-intelligence.js";

export type AkuityExtensionV1GetExtensionSettingsResponse = {
  akuityIntelligence?: AkuityKargoV1AkuityIntelligence;
  instanceId?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityExtensionV1GetExtensionSettingsResponseSchema: Schema<AkuityExtensionV1GetExtensionSettingsResponse> =
  s.object<AkuityExtensionV1GetExtensionSettingsResponse>(
    {
      akuityIntelligence: s.optional(s.lazy(() => akuityKargoV1AkuityIntelligenceSchema)),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
