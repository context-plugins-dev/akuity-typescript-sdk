import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonRepoSchema,
  type AkuityArgocdV1AddonRepo,
} from "./akuity-argocd-v1-addon-repo.js";

export type AkuityArgocdV1CreateInstanceAddonRepoResponse = {
  addonRepo?: AkuityArgocdV1AddonRepo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CreateInstanceAddonRepoResponseSchema: Schema<AkuityArgocdV1CreateInstanceAddonRepoResponse> =
  s.object<AkuityArgocdV1CreateInstanceAddonRepoResponse>(
    {
      addonRepo: s.optional(s.lazy(() => akuityArgocdV1AddonRepoSchema)),
    },
    { additionalProperties: s.json() },
  );
