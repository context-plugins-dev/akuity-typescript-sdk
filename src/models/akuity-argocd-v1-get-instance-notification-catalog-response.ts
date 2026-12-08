import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetInstanceNotificationCatalogResponse = {
  catalog?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceNotificationCatalogResponseSchema: Schema<AkuityArgocdV1GetInstanceNotificationCatalogResponse> =
  s.object<AkuityArgocdV1GetInstanceNotificationCatalogResponse>(
    {
      catalog: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
