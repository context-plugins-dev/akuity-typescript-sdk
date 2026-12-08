import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1HelmSourceSchema,
  type AkuityArgocdV1HelmSource,
} from "./akuity-argocd-v1-helm-source.js";
import {
  akuityArgocdV1KustomizeSourceSchema,
  type AkuityArgocdV1KustomizeSource,
} from "./akuity-argocd-v1-kustomize-source.js";

export type AkuityArgocdV1ManifestSource = {
  helmSource?: AkuityArgocdV1HelmSource;
  kustomizeSource?: AkuityArgocdV1KustomizeSource;
  path?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ManifestSourceSchema: Schema<AkuityArgocdV1ManifestSource> =
  s.object<AkuityArgocdV1ManifestSource>(
    {
      helmSource: s.optional(s.lazy(() => akuityArgocdV1HelmSourceSchema)),
      kustomizeSource: s.optional(s.lazy(() => akuityArgocdV1KustomizeSourceSchema)),
      path: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
