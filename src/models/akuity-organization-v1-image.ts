import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ImageCveScanResultSchema,
  type AkuityOrganizationV1ImageCveScanResult,
} from "./akuity-organization-v1-image-cve-scan-result.js";

export type AkuityOrganizationV1Image = {
  containerCount?: number;
  cveScanResult?: AkuityOrganizationV1ImageCveScanResult;
  digest?: string;
  name?: string;
  tag?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ImageSchema: Schema<AkuityOrganizationV1Image> =
  s.object<AkuityOrganizationV1Image>(
    {
      containerCount: s.optional(s.int()),
      cveScanResult: s.optional(s.lazy(() => akuityOrganizationV1ImageCveScanResultSchema)),
      digest: s.optional(s.string()),
      name: s.optional(s.string()),
      tag: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
