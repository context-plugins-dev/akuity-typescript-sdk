import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdBannerConfig = {
  message?: string;
  permanent?: boolean;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdBannerConfigSchema: Schema<AkuityArgocdV1ArgoCdBannerConfig> =
  s.object<AkuityArgocdV1ArgoCdBannerConfig>(
    {
      message: s.optional(s.string()),
      permanent: s.optional(s.boolean()),
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
