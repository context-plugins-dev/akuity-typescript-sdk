import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1ResourcesSchema, type AkuityArgocdV1Resources } from "./akuity-argocd-v1-resources.js";

export type AkuityArgocdV1RepoServerResources = {
  limits?: AkuityArgocdV1Resources;
  replicas?: number;
  requests?: AkuityArgocdV1Resources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RepoServerResourcesSchema: Schema<AkuityArgocdV1RepoServerResources> =
  s.object<AkuityArgocdV1RepoServerResources>(
    {
      limits: s.optional(s.lazy(() => akuityArgocdV1ResourcesSchema)),
      replicas: s.optional(s.int()),
      requests: s.optional(s.lazy(() => akuityArgocdV1ResourcesSchema)),
    },
    { additionalProperties: s.json() },
  );
