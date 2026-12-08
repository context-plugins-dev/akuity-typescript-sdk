import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1AkVersion = {
  features?: string[];
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1AkVersionSchema: Schema<AkuitySystemV1AkVersion> =
  s.object<AkuitySystemV1AkVersion>(
    {
      features: s.optional(s.array(s.string())),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
