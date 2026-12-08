import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiMessageAdditionalContentTypeSchema,
  type AkuityOrganizationV1AiMessageAdditionalContentType,
} from "./akuity-organization-v1-ai-message-additional-content-type.js";

export type AkuityOrganizationV1AiMessageAdditionalContent = {
  buttonPrompt?: string;
  buttonTitle?: string;
  content?: string;
  contentTitle?: string;
  type?: AkuityOrganizationV1AiMessageAdditionalContentType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiMessageAdditionalContentSchema: Schema<AkuityOrganizationV1AiMessageAdditionalContent> =
  s.object<AkuityOrganizationV1AiMessageAdditionalContent>(
    {
      buttonPrompt: s.optional(s.string()),
      buttonTitle: s.optional(s.string()),
      content: s.optional(s.string()),
      contentTitle: s.optional(s.string()),
      type: s.optional(s.lazy(() => akuityOrganizationV1AiMessageAdditionalContentTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
