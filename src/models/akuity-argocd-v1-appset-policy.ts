import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AppsetPolicy = {
  overridePolicy?: boolean;
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AppsetPolicySchema: Schema<AkuityArgocdV1AppsetPolicy> =
  s.object<AkuityArgocdV1AppsetPolicy>(
    {
      overridePolicy: s.optional(s.boolean()),
      policy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
