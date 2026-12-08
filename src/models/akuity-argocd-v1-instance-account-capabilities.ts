import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1InstanceAccountCapabilities = {
  apiKey?: boolean;
  login?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1InstanceAccountCapabilitiesSchema: Schema<AkuityArgocdV1InstanceAccountCapabilities> =
  s.object<AkuityArgocdV1InstanceAccountCapabilities>(
    {
      apiKey: s.optional(s.boolean()),
      login: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
