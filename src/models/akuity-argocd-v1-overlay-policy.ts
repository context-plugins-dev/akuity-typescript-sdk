import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1OverlayPolicy = {
  name?: string;
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1OverlayPolicySchema: Schema<AkuityArgocdV1OverlayPolicy> =
  s.object<AkuityArgocdV1OverlayPolicy>(
    {
      name: s.optional(s.string()),
      policy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
