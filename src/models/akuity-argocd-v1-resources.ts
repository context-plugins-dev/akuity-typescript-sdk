import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1Resources = {
  cpu?: string;
  mem?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ResourcesSchema: Schema<AkuityArgocdV1Resources> =
  s.object<AkuityArgocdV1Resources>(
    {
      cpu: s.optional(s.string()),
      mem: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
