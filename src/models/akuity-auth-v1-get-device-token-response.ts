import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityAuthV1GetDeviceTokenResponse = {
  accessToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityAuthV1GetDeviceTokenResponseSchema: Schema<AkuityAuthV1GetDeviceTokenResponse> =
  s.object<AkuityAuthV1GetDeviceTokenResponse>(
    {
      accessToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
