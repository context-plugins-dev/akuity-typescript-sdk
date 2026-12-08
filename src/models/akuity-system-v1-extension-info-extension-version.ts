import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1ExtensionInfoExtensionVersion = {
  sha256Sum?: string;
  url?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1ExtensionInfoExtensionVersionSchema: Schema<AkuitySystemV1ExtensionInfoExtensionVersion> =
  s.object<AkuitySystemV1ExtensionInfoExtensionVersion>(
    {
      sha256Sum: s.optional(s.string()),
      url: s.optional(s.string()),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
