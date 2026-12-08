import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1FindSchema, type AkuityArgocdV1Find } from "./akuity-argocd-v1-find.js";

export type AkuityArgocdV1Discover = {
  fileName?: string;
  find?: AkuityArgocdV1Find;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1DiscoverSchema: Schema<AkuityArgocdV1Discover> = s.object<AkuityArgocdV1Discover>(
  {
    fileName: s.optional(s.string()),
    find: s.optional(s.lazy(() => akuityArgocdV1FindSchema)),
  },
  { additionalProperties: s.json() },
);
