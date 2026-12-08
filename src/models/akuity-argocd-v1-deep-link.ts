import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1DeepLink = {
  description?: string;
  iconClass?: string;
  if?: string;
  title?: string;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1DeepLinkSchema: Schema<AkuityArgocdV1DeepLink> = s.object<AkuityArgocdV1DeepLink>(
  {
    description: s.optional(s.string()),
    iconClass: s.optional(s.string()),
    if: s.optional(s.string()),
    title: s.optional(s.string()),
    url: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
