import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AppTemplateSchema,
  type AkuityArgocdV1AppTemplate,
} from "./akuity-argocd-v1-app-template.js";
import {
  akuityArgocdV1ClusterSelectorSchema,
  type AkuityArgocdV1ClusterSelector,
} from "./akuity-argocd-v1-cluster-selector.js";
import {
  akuityArgocdV1HelmValuesSchema,
  type AkuityArgocdV1HelmValues,
} from "./akuity-argocd-v1-helm-values.js";
import {
  akuityArgocdV1ManifestSourceSchema,
  type AkuityArgocdV1ManifestSource,
} from "./akuity-argocd-v1-manifest-source.js";
import {
  akuityArgocdV1PatchCustomizationSchema,
  type AkuityArgocdV1PatchCustomization,
} from "./akuity-argocd-v1-patch-customization.js";

export type AkuityArgocdV1AddonSpec = {
  addonType?: string;
  appTemplate?: AkuityArgocdV1AppTemplate;
  clusterOverrides?: Record<string, AkuityArgocdV1ManifestSource>;
  clusterSelector?: AkuityArgocdV1ClusterSelector;
  defaultManifest?: AkuityArgocdV1ManifestSource;
  enabled?: boolean;
  envOverrides?: Record<string, AkuityArgocdV1ManifestSource>;
  helmValues?: AkuityArgocdV1HelmValues;
  name?: string;
  patchCustomizations?: AkuityArgocdV1PatchCustomization[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonSpecSchema: Schema<AkuityArgocdV1AddonSpec> =
  s.object<AkuityArgocdV1AddonSpec>(
    {
      addonType: s.optional(s.string()),
      appTemplate: s.optional(s.lazy(() => akuityArgocdV1AppTemplateSchema)),
      clusterOverrides: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1ManifestSourceSchema),
        ),
      ),
      clusterSelector: s.optional(s.lazy(() => akuityArgocdV1ClusterSelectorSchema)),
      defaultManifest: s.optional(s.lazy(() => akuityArgocdV1ManifestSourceSchema)),
      enabled: s.optional(s.boolean()),
      envOverrides: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1ManifestSourceSchema),
        ),
      ),
      helmValues: s.optional(s.lazy(() => akuityArgocdV1HelmValuesSchema)),
      name: s.optional(s.string()),
      patchCustomizations: s.optional(s.array(s.lazy(() => akuityArgocdV1PatchCustomizationSchema))),
    },
    { additionalProperties: s.json() },
  );
