import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1SelectorSchema, type AkuityArgocdV1Selector } from "./akuity-argocd-v1-selector.js";

export type AkuityArgocdV1ClusterSelector = {
  labelFilters?: AkuityArgocdV1Selector[];
  nameFilters?: AkuityArgocdV1Selector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterSelectorSchema: Schema<AkuityArgocdV1ClusterSelector> =
  s.object<AkuityArgocdV1ClusterSelector>(
    {
      labelFilters: s.optional(s.array(s.lazy(() => akuityArgocdV1SelectorSchema))),
      nameFilters: s.optional(s.array(s.lazy(() => akuityArgocdV1SelectorSchema))),
    },
    { additionalProperties: s.json() },
  );
