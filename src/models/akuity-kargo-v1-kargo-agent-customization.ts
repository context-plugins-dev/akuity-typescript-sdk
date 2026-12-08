import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1KargoAgentCustomization = {
  autoUpgradeDisabled?: boolean;
  kustomization?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoAgentCustomizationSchema: Schema<AkuityKargoV1KargoAgentCustomization> =
  s.object<AkuityKargoV1KargoAgentCustomization>(
    {
      autoUpgradeDisabled: s.optional(s.boolean()),
      kustomization: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
