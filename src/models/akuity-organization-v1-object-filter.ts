import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ObjectFilter = {
  enabled?: boolean;
  includeChildObjects?: boolean;
  objectGroup?: string[];
  objectKind?: string[];
  objectName?: string[];
  objectParentApplicationName?: string[];
  objectParentKargoProjectName?: string[];
  objectParentName?: string[];
  objectParentParentName?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ObjectFilterSchema: Schema<AkuityOrganizationV1ObjectFilter> =
  s.object<AkuityOrganizationV1ObjectFilter>(
    {
      enabled: s.optional(s.boolean()),
      includeChildObjects: s.optional(s.boolean()),
      objectGroup: s.optional(s.array(s.string())),
      objectKind: s.optional(s.array(s.string())),
      objectName: s.optional(s.array(s.string())),
      objectParentApplicationName: s.optional(s.array(s.string())),
      objectParentKargoProjectName: s.optional(s.array(s.string())),
      objectParentName: s.optional(s.array(s.string())),
      objectParentParentName: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
