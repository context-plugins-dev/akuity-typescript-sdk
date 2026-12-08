import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1OverlayPolicySchema,
  type AkuityArgocdV1OverlayPolicy,
} from "./akuity-argocd-v1-overlay-policy.js";

export type AkuityArgocdV1ArgoCdrbacConfigMap = {
  defaultPolicy?: string;
  overlayPolicies?: AkuityArgocdV1OverlayPolicy[];
  policyCsv?: string;
  scopes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdrbacConfigMapSchema: Schema<AkuityArgocdV1ArgoCdrbacConfigMap> =
  s.object<AkuityArgocdV1ArgoCdrbacConfigMap>(
    {
      defaultPolicy: s.optional(s.string()),
      overlayPolicies: s.optional(s.array(s.lazy(() => akuityArgocdV1OverlayPolicySchema))),
      policyCsv: s.optional(s.string()),
      scopes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
