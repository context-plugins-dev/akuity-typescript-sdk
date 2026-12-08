import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GoogleRpcStatusError = {
  /** gRPC status code (google.rpc.Code) */
  code?: number;
  details?: Record<string, unknown>[];
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const googleRpcStatusErrorSchema: Schema<GoogleRpcStatusError> = s.object<GoogleRpcStatusError>(
  {
    code: s.optional(s.int()),
    details: s.optional(s.array(s.record(s.string(), s.unknown()))),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
