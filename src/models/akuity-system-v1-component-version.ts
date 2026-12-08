import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1AkVersionSchema,
  type AkuitySystemV1AkVersion,
} from "./akuity-system-v1-ak-version.js";
import {
  akuitySystemV1SecurityAdvisorySchema,
  type AkuitySystemV1SecurityAdvisory,
} from "./akuity-system-v1-security-advisory.js";

export type AkuitySystemV1ComponentVersion = {
  akVersions?: AkuitySystemV1AkVersion[];
  label?: string;
  securityAdvisories?: AkuitySystemV1SecurityAdvisory[];
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1ComponentVersionSchema: Schema<AkuitySystemV1ComponentVersion> =
  s.object<AkuitySystemV1ComponentVersion>(
    {
      akVersions: s.optional(s.array(s.lazy(() => akuitySystemV1AkVersionSchema))),
      label: s.optional(s.string()),
      securityAdvisories: s.optional(s.array(s.lazy(() => akuitySystemV1SecurityAdvisorySchema))),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
