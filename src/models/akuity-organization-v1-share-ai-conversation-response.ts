import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1SlackInfoSchema,
  type AkuityOrganizationV1SlackInfo,
} from "./akuity-organization-v1-slack-info.js";

export type AkuityOrganizationV1ShareAiConversationResponse = {
  slackInfo?: AkuityOrganizationV1SlackInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ShareAiConversationResponseSchema: Schema<AkuityOrganizationV1ShareAiConversationResponse> =
  s.object<AkuityOrganizationV1ShareAiConversationResponse>(
    {
      slackInfo: s.optional(s.lazy(() => akuityOrganizationV1SlackInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
