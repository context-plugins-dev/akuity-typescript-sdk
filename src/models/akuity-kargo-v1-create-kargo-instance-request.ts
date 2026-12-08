import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1CreateKargoInstanceRequest = {
  description?: string;
  name?: string;
  organizationId?: string;
  version?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1CreateKargoInstanceRequestSchema: Schema<AkuityKargoV1CreateKargoInstanceRequest> =
  s.object<AkuityKargoV1CreateKargoInstanceRequest>(
    {
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      version: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
