import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiCustomModelSchema,
  type AkuityOrganizationV1AiCustomModel,
} from "./akuity-organization-v1-ai-custom-model.js";
import {
  akuityOrganizationV1AiToolPolicySchema,
  type AkuityOrganizationV1AiToolPolicy,
} from "./akuity-organization-v1-ai-tool-policy.js";

export type AkuityOrganizationV1AiSettings = {
  customModels?: AkuityOrganizationV1AiCustomModel[];
  modelVersion?: string;
  toolPolicies?: AkuityOrganizationV1AiToolPolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiSettingsSchema: Schema<AkuityOrganizationV1AiSettings> =
  s.object<AkuityOrganizationV1AiSettings>(
    {
      customModels: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiCustomModelSchema))),
      modelVersion: s.optional(s.string()),
      toolPolicies: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiToolPolicySchema))),
    },
    { additionalProperties: s.json() },
  );
