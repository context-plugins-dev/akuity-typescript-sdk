import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityAuthV1GetDeviceCodeResponse = {
  deviceCode?: string;
  expiresInSeconds?: number;
  intervalSeconds?: number;
  userCode?: string;
  verificationUri?: string;
  verificationUriComplete?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityAuthV1GetDeviceCodeResponseSchema: Schema<AkuityAuthV1GetDeviceCodeResponse> =
  s.object<AkuityAuthV1GetDeviceCodeResponse>(
    {
      deviceCode: s.optional(s.string()),
      expiresInSeconds: s.optional(s.int()),
      intervalSeconds: s.optional(s.int()),
      userCode: s.optional(s.string()),
      verificationUri: s.optional(s.string()),
      verificationUriComplete: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
