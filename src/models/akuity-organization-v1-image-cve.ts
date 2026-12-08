import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ImageCve = {
  description?: string;
  fixedVersion?: string;
  installedVersion?: string;
  primaryUrl?: string;
  severity?: string;
  status?: string;
  title?: string;
  vulnerabilityId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ImageCveSchema: Schema<AkuityOrganizationV1ImageCve> =
  s.object<AkuityOrganizationV1ImageCve>(
    {
      description: s.optional(s.string()),
      fixedVersion: s.optional(s.string()),
      installedVersion: s.optional(s.string()),
      primaryUrl: s.optional(s.string()),
      severity: s.optional(s.string()),
      status: s.optional(s.string()),
      title: s.optional(s.string()),
      vulnerabilityId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
