import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AiCustomModel = {
  apiBase?: string;
  apiKey?: string;
  models?: string[];
  prefixId?: string;
  provider?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiCustomModelSchema: Schema<AkuityOrganizationV1AiCustomModel> =
  s.object<AkuityOrganizationV1AiCustomModel>(
    {
      apiBase: s.optional(s.string()),
      apiKey: s.optional(s.string()),
      models: s.optional(s.array(s.string())),
      prefixId: s.optional(s.string()),
      provider: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
