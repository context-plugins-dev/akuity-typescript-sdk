import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdStatusBadgeConfig = {
  enabled?: boolean;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdStatusBadgeConfigSchema: Schema<AkuityArgocdV1ArgoCdStatusBadgeConfig> =
  s.object<AkuityArgocdV1ArgoCdStatusBadgeConfig>(
    {
      enabled: s.optional(s.boolean()),
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
