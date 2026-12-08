import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1InstanceVersionSchema,
  type AkuityArgocdV1InstanceVersion,
} from "./akuity-argocd-v1-instance-version.js";

export type AkuityArgocdV1ListInstanceVersionsResponse = {
  versions?: AkuityArgocdV1InstanceVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListInstanceVersionsResponseSchema: Schema<AkuityArgocdV1ListInstanceVersionsResponse> =
  s.object<AkuityArgocdV1ListInstanceVersionsResponse>(
    {
      versions: s.optional(s.array(s.lazy(() => akuityArgocdV1InstanceVersionSchema))),
    },
    { additionalProperties: s.json() },
  );
