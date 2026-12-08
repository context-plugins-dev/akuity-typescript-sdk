import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1KustomizeHelmChartSchema,
  type AkuityArgocdV1KustomizeHelmChart,
} from "./akuity-argocd-v1-kustomize-helm-chart.js";
import {
  akuityArgocdV1KustomizeImageSchema,
  type AkuityArgocdV1KustomizeImage,
} from "./akuity-argocd-v1-kustomize-image.js";

export type AkuityArgocdV1KustomizeSource = {
  helmCharts?: AkuityArgocdV1KustomizeHelmChart[];
  images?: AkuityArgocdV1KustomizeImage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1KustomizeSourceSchema: Schema<AkuityArgocdV1KustomizeSource> =
  s.object<AkuityArgocdV1KustomizeSource>(
    {
      helmCharts: s.optional(s.array(s.lazy(() => akuityArgocdV1KustomizeHelmChartSchema))),
      images: s.optional(s.array(s.lazy(() => akuityArgocdV1KustomizeImageSchema))),
    },
    { additionalProperties: s.json() },
  );
