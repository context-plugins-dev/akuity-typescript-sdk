import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1GetAiProviderModelsResponse = {
  models?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetAiProviderModelsResponseSchema: Schema<AkuityOrganizationV1GetAiProviderModelsResponse> =
  s.object<AkuityOrganizationV1GetAiProviderModelsResponse>(
    {
      models: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
