import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1IncidentsGroupingConfig = {
  argocdApplicationNames?: string[];
  k8SNamespaces?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1IncidentsGroupingConfigSchema: Schema<AkuityArgocdV1IncidentsGroupingConfig> =
  s.object<AkuityArgocdV1IncidentsGroupingConfig>(
    {
      argocdApplicationNames: s.optional(s.array(s.string())),
      k8SNamespaces: s.optional(s.array(s.string())),
      _keysMap: {
        k8SNamespaces: "k8sNamespaces",
      },
    },
    { additionalProperties: s.json() },
  );
