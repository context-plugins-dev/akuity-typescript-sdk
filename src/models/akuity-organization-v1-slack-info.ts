import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1SlackInfo = {
  channelId?: string;
  channelName?: string;
  instanceId?: string;
  permalink?: string;
  threadId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1SlackInfoSchema: Schema<AkuityOrganizationV1SlackInfo> =
  s.object<AkuityOrganizationV1SlackInfo>(
    {
      channelId: s.optional(s.string()),
      channelName: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      permalink: s.optional(s.string()),
      threadId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
