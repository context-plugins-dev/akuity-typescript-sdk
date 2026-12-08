import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ManagedClusterSchema,
  type AkuityArgocdV1ManagedCluster,
} from "./akuity-argocd-v1-managed-cluster.js";

export type AkuityArgocdV1RepoServerDelegate = {
  controlPlane?: boolean;
  managedCluster?: AkuityArgocdV1ManagedCluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RepoServerDelegateSchema: Schema<AkuityArgocdV1RepoServerDelegate> =
  s.object<AkuityArgocdV1RepoServerDelegate>(
    {
      controlPlane: s.optional(s.boolean()),
      managedCluster: s.optional(s.lazy(() => akuityArgocdV1ManagedClusterSchema)),
    },
    { additionalProperties: s.json() },
  );
