import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1InstanceSchema, type AkuityArgocdV1Instance } from "./akuity-argocd-v1-instance.js";

export type AkuityArgocdV1CreateInstanceResponse = {
  instance?: AkuityArgocdV1Instance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CreateInstanceResponseSchema: Schema<AkuityArgocdV1CreateInstanceResponse> =
  s.object<AkuityArgocdV1CreateInstanceResponse>(
    {
      instance: s.optional(s.lazy(() => akuityArgocdV1InstanceSchema)),
    },
    { additionalProperties: s.json() },
  );
