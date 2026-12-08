import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse = {
  config?: Record<string, string>;
  ownedByCluster?: string;
  secret?: Record<string, string>;
  sshConfig?: Record<string, string>;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceImageUpdaterSettingsResponseSchema: Schema<AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse> =
  s.object<AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse>(
    {
      config: s.optional(s.record(s.string(), s.string())),
      ownedByCluster: s.optional(s.string()),
      secret: s.optional(s.record(s.string(), s.string())),
      sshConfig: s.optional(s.record(s.string(), s.string())),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
