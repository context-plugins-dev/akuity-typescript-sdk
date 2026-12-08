import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetInstanceNotificationSettingsResponse = {
  config?: Record<string, string>;
  ownedByCluster?: string;
  secret?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceNotificationSettingsResponseSchema: Schema<AkuityArgocdV1GetInstanceNotificationSettingsResponse> =
  s.object<AkuityArgocdV1GetInstanceNotificationSettingsResponse>(
    {
      config: s.optional(s.record(s.string(), s.string())),
      ownedByCluster: s.optional(s.string()),
      secret: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
