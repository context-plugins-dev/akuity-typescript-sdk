import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AddonMarketplaceInstallOverrides = {
  clusters?: string[];
  envs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonMarketplaceInstallOverridesSchema: Schema<AkuityArgocdV1AddonMarketplaceInstallOverrides> =
  s.object<AkuityArgocdV1AddonMarketplaceInstallOverrides>(
    {
      clusters: s.optional(s.array(s.string())),
      envs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
