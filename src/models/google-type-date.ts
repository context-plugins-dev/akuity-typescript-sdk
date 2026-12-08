import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GoogleTypeDate = {
  day?: number;
  month?: number;
  year?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const googleTypeDateSchema: Schema<GoogleTypeDate> = s.object<GoogleTypeDate>(
  {
    day: s.optional(s.int()),
    month: s.optional(s.int()),
    year: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
