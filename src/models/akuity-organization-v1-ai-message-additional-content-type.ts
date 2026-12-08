import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1AiMessageAdditionalContentType = {
  AiMessageAdditionalContentTypeUnspecified: "AI_MESSAGE_ADDITIONAL_CONTENT_TYPE_UNSPECIFIED",
  AiMessageAdditionalContentTypeDiff: "AI_MESSAGE_ADDITIONAL_CONTENT_TYPE_DIFF",
  AiMessageAdditionalContentTypeMarkdown: "AI_MESSAGE_ADDITIONAL_CONTENT_TYPE_MARKDOWN",
} as const;
export type AkuityOrganizationV1AiMessageAdditionalContentType =
  | (typeof AkuityOrganizationV1AiMessageAdditionalContentType)[keyof typeof AkuityOrganizationV1AiMessageAdditionalContentType]
  | (string & {});

export const akuityOrganizationV1AiMessageAdditionalContentTypeSchema: EnumSchema<AkuityOrganizationV1AiMessageAdditionalContentType> =
  s.enumOf<AkuityOrganizationV1AiMessageAdditionalContentType>(
    AkuityOrganizationV1AiMessageAdditionalContentType,
  );
