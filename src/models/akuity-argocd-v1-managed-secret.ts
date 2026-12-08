import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ManagedSecretTypeSchema,
  type AkuityArgocdV1ManagedSecretType,
} from "./akuity-argocd-v1-managed-secret-type.js";
import {
  akuityArgocdV1ObjectSelectorSchema,
  type AkuityArgocdV1ObjectSelector,
} from "./akuity-argocd-v1-object-selector.js";

export type AkuityArgocdV1ManagedSecret = {
  allowedClusters?: string[];
  clusterSelector?: AkuityArgocdV1ObjectSelector;
  labels?: Record<string, string>;
  name?: string;
  secretKeys?: string[];
  type?: AkuityArgocdV1ManagedSecretType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ManagedSecretSchema: Schema<AkuityArgocdV1ManagedSecret> =
  s.object<AkuityArgocdV1ManagedSecret>(
    {
      allowedClusters: s.optional(s.array(s.string())),
      clusterSelector: s.optional(s.lazy(() => akuityArgocdV1ObjectSelectorSchema)),
      labels: s.optional(s.record(s.string(), s.string())),
      name: s.optional(s.string()),
      secretKeys: s.optional(s.array(s.string())),
      type: s.optional(s.lazy(() => akuityArgocdV1ManagedSecretTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
