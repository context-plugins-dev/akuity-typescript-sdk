import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityTypesK8SV1ColumnInfo = {
  name?: string;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesK8Sv1ColumnInfoSchema: Schema<AkuityTypesK8SV1ColumnInfo> =
  s.object<AkuityTypesK8SV1ColumnInfo>(
    {
      name: s.optional(s.string()),
      title: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
