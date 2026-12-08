import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonRepoSchema,
  type AkuityArgocdV1AddonRepo,
} from "./akuity-argocd-v1-addon-repo.js";

export type AkuityArgocdV1GetInstanceAddonRepoResponse = {
  addonRepo?: AkuityArgocdV1AddonRepo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceAddonRepoResponseSchema: Schema<AkuityArgocdV1GetInstanceAddonRepoResponse> =
  s.object<AkuityArgocdV1GetInstanceAddonRepoResponse>(
    {
      addonRepo: s.optional(s.lazy(() => akuityArgocdV1AddonRepoSchema)),
    },
    { additionalProperties: s.json() },
  );
