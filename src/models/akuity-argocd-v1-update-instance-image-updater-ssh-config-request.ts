import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest = {
  config?: Record<string, string>;
  id?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequestSchema: Schema<AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest> =
  s.object<AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest>(
    {
      config: s.optional(s.record(s.string(), s.string())),
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
