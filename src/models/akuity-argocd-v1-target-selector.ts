import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1TargetSelector = {
  argocdApplications?: string[];
  clusters?: string[];
  degradedFor?: string;
  k8SNamespaces?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1TargetSelectorSchema: Schema<AkuityArgocdV1TargetSelector> =
  s.object<AkuityArgocdV1TargetSelector>(
    {
      argocdApplications: s.optional(s.array(s.string())),
      clusters: s.optional(s.array(s.string())),
      degradedFor: s.optional(s.string()),
      k8SNamespaces: s.optional(s.array(s.string())),
      _keysMap: {
        k8SNamespaces: "k8sNamespaces",
      },
    },
    { additionalProperties: s.json() },
  );
