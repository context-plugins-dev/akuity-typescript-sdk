import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1CrossplaneExtensionResource = {
  group?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CrossplaneExtensionResourceSchema: Schema<AkuityArgocdV1CrossplaneExtensionResource> =
  s.object<AkuityArgocdV1CrossplaneExtensionResource>(
    {
      group: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
