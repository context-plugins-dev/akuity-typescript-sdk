import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiMessageContextSchema,
  type AkuityOrganizationV1AiMessageContext,
} from "./akuity-organization-v1-ai-message-context.js";

export type AkuityOrganizationV1AiSuggestedChange = {
  applied?: boolean;
  context?: AkuityOrganizationV1AiMessageContext;
  new?: string;
  old?: string;
  patch?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiSuggestedChangeSchema: Schema<AkuityOrganizationV1AiSuggestedChange> =
  s.object<AkuityOrganizationV1AiSuggestedChange>(
    {
      applied: s.optional(s.boolean()),
      context: s.optional(s.lazy(() => akuityOrganizationV1AiMessageContextSchema)),
      new: s.optional(s.string()),
      old: s.optional(s.string()),
      patch: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
