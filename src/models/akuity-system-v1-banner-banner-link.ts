import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1BannerBannerLink = {
  name?: string;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1BannerBannerLinkSchema: Schema<AkuitySystemV1BannerBannerLink> =
  s.object<AkuitySystemV1BannerBannerLink>(
    {
      name: s.optional(s.string()),
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
