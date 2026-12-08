import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdGoogleAnalyticsConfig = {
  anonymizeUsers?: boolean;
  trackingId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdGoogleAnalyticsConfigSchema: Schema<AkuityArgocdV1ArgoCdGoogleAnalyticsConfig> =
  s.object<AkuityArgocdV1ArgoCdGoogleAnalyticsConfig>(
    {
      anonymizeUsers: s.optional(s.boolean()),
      trackingId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
