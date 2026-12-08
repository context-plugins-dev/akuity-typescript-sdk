import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1BannerBannerLinkSchema,
  type AkuitySystemV1BannerBannerLink,
} from "./akuity-system-v1-banner-banner-link.js";

export type AkuitySystemV1Banner = {
  closable?: string;
  links?: AkuitySystemV1BannerBannerLink[];
  message?: string;
  paidCustomersOnly?: boolean;
  title?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1BannerSchema: Schema<AkuitySystemV1Banner> = s.object<AkuitySystemV1Banner>(
  {
    closable: s.optional(s.string()),
    links: s.optional(s.array(s.lazy(() => akuitySystemV1BannerBannerLinkSchema))),
    message: s.optional(s.string()),
    paidCustomersOnly: s.optional(s.boolean()),
    title: s.optional(s.string()),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
