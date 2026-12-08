import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1AddonSchema, type AkuityArgocdV1Addon } from "./akuity-argocd-v1-addon.js";

export type AkuityArgocdV1ListInstanceAddonsResponse = {
  addons?: AkuityArgocdV1Addon[];
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListInstanceAddonsResponseSchema: Schema<AkuityArgocdV1ListInstanceAddonsResponse> =
  s.object<AkuityArgocdV1ListInstanceAddonsResponse>(
    {
      addons: s.optional(s.array(s.lazy(() => akuityArgocdV1AddonSchema))),
      totalCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
