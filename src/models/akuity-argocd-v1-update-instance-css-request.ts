import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1UpdateInstanceCssRequest = {
  css?: string;
  id?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceCssRequestSchema: Schema<AkuityArgocdV1UpdateInstanceCssRequest> =
  s.object<AkuityArgocdV1UpdateInstanceCssRequest>(
    {
      css: s.optional(s.string()),
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
