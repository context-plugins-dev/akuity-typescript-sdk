import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityTypesK8SV1GroupVersionKind = {
  group?: string;
  kind?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesK8Sv1GroupVersionKindSchema: Schema<AkuityTypesK8SV1GroupVersionKind> =
  s.object<AkuityTypesK8SV1GroupVersionKind>(
    {
      group: s.optional(s.string()),
      kind: s.optional(s.string()),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
