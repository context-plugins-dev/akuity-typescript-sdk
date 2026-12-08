import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AppsetPlugins = {
  baseUrl?: string;
  name?: string;
  requestTimeout?: number;
  token?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AppsetPluginsSchema: Schema<AkuityArgocdV1AppsetPlugins> =
  s.object<AkuityArgocdV1AppsetPlugins>(
    {
      baseUrl: s.optional(s.string()),
      name: s.optional(s.string()),
      requestTimeout: s.optional(s.int()),
      token: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
