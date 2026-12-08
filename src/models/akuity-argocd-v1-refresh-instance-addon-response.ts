import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1AddonSchema, type AkuityArgocdV1Addon } from "./akuity-argocd-v1-addon.js";

export type AkuityArgocdV1RefreshInstanceAddonResponse = {
  addon?: AkuityArgocdV1Addon;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RefreshInstanceAddonResponseSchema: Schema<AkuityArgocdV1RefreshInstanceAddonResponse> =
  s.object<AkuityArgocdV1RefreshInstanceAddonResponse>(
    {
      addon: s.optional(s.lazy(() => akuityArgocdV1AddonSchema)),
    },
    { additionalProperties: s.json() },
  );
