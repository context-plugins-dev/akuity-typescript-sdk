import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1UpdateInstanceNotificationConfigRequest = {
  config?: Record<string, string>;
  id?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceNotificationConfigRequestSchema: Schema<AkuityArgocdV1UpdateInstanceNotificationConfigRequest> =
  s.object<AkuityArgocdV1UpdateInstanceNotificationConfigRequest>(
    {
      config: s.optional(s.record(s.string(), s.string())),
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
