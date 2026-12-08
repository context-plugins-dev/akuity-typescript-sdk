import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1DeepLinkSchema, type AkuityArgocdV1DeepLink } from "./akuity-argocd-v1-deep-link.js";

export type AkuityArgocdV1ArgoCdDeepLinks = {
  applicationLinks?: AkuityArgocdV1DeepLink[];
  projectLinks?: AkuityArgocdV1DeepLink[];
  resourceLinks?: AkuityArgocdV1DeepLink[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdDeepLinksSchema: Schema<AkuityArgocdV1ArgoCdDeepLinks> =
  s.object<AkuityArgocdV1ArgoCdDeepLinks>(
    {
      applicationLinks: s.optional(s.array(s.lazy(() => akuityArgocdV1DeepLinkSchema))),
      projectLinks: s.optional(s.array(s.lazy(() => akuityArgocdV1DeepLinkSchema))),
      resourceLinks: s.optional(s.array(s.lazy(() => akuityArgocdV1DeepLinkSchema))),
    },
    { additionalProperties: s.json() },
  );
