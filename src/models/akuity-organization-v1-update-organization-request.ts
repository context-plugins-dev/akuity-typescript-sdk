import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiSettingsSchema,
  type AkuityOrganizationV1AiSettings,
} from "./akuity-organization-v1-ai-settings.js";
import {
  akuityOrganizationV1MfaSettingsSchema,
  type AkuityOrganizationV1MfaSettings,
} from "./akuity-organization-v1-mfa-settings.js";

export type AkuityOrganizationV1UpdateOrganizationRequest = {
  ai?: AkuityOrganizationV1AiSettings;
  id?: string;
  mfa?: AkuityOrganizationV1MfaSettings;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateOrganizationRequestSchema: Schema<AkuityOrganizationV1UpdateOrganizationRequest> =
  s.object<AkuityOrganizationV1UpdateOrganizationRequest>(
    {
      ai: s.optional(s.lazy(() => akuityOrganizationV1AiSettingsSchema)),
      id: s.optional(s.string()),
      mfa: s.optional(s.lazy(() => akuityOrganizationV1MfaSettingsSchema)),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
