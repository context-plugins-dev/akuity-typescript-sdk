import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuitySystemV1BannerSchema, type AkuitySystemV1Banner } from "./akuity-system-v1-banner.js";

export type AkuitySystemV1GetAnnouncementResponse = {
  banner?: AkuitySystemV1Banner;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1GetAnnouncementResponseSchema: Schema<AkuitySystemV1GetAnnouncementResponse> =
  s.object<AkuitySystemV1GetAnnouncementResponse>(
    {
      banner: s.optional(s.lazy(() => akuitySystemV1BannerSchema)),
    },
    { additionalProperties: s.json() },
  );
