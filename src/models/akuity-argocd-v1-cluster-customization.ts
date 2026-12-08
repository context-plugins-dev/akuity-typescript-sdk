import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ClusterCustomization = {
  appReplication?: boolean;
  autoUpgradeDisabled?: boolean;
  kustomization?: Record<string, unknown>;
  redisTunneling?: boolean;
  serverSideDiffEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterCustomizationSchema: Schema<AkuityArgocdV1ClusterCustomization> =
  s.object<AkuityArgocdV1ClusterCustomization>(
    {
      appReplication: s.optional(s.boolean()),
      autoUpgradeDisabled: s.optional(s.boolean()),
      kustomization: s.optional(s.record(s.string(), s.unknown())),
      redisTunneling: s.optional(s.boolean()),
      serverSideDiffEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
