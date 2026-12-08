import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1DirectClusterTypeSchema,
  type AkuityArgocdV1DirectClusterType,
} from "./akuity-argocd-v1-direct-cluster-type.js";

export type AkuityArgocdV1DirectClusterSpec = {
  caData?: string;
  clusterType?: AkuityArgocdV1DirectClusterType;
  kargoInstanceId?: string;
  organization?: string;
  server?: string;
  token?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1DirectClusterSpecSchema: Schema<AkuityArgocdV1DirectClusterSpec> =
  s.object<AkuityArgocdV1DirectClusterSpec>(
    {
      caData: s.optional(s.string()),
      clusterType: s.optional(s.lazy(() => akuityArgocdV1DirectClusterTypeSchema)),
      kargoInstanceId: s.optional(s.string()),
      organization: s.optional(s.string()),
      server: s.optional(s.string()),
      token: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
