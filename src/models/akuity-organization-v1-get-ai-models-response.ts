import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1GetAiModelsResponse = {
  mainModel?: string;
  models?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetAiModelsResponseSchema: Schema<AkuityOrganizationV1GetAiModelsResponse> =
  s.object<AkuityOrganizationV1GetAiModelsResponse>(
    {
      mainModel: s.optional(s.string()),
      models: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
