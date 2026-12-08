import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1InstanceSchema, type AkuityArgocdV1Instance } from "./akuity-argocd-v1-instance.js";

export type AkuityArgocdV1ListInstancesResponse = {
  instances?: AkuityArgocdV1Instance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListInstancesResponseSchema: Schema<AkuityArgocdV1ListInstancesResponse> =
  s.object<AkuityArgocdV1ListInstancesResponse>(
    {
      instances: s.optional(s.array(s.lazy(() => akuityArgocdV1InstanceSchema))),
    },
    { additionalProperties: s.json() },
  );
