import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ClusterArgoCdNotificationsSettings = {
  inClusterSettings?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterArgoCdNotificationsSettingsSchema: Schema<AkuityArgocdV1ClusterArgoCdNotificationsSettings> =
  s.object<AkuityArgocdV1ClusterArgoCdNotificationsSettings>(
    {
      inClusterSettings: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
