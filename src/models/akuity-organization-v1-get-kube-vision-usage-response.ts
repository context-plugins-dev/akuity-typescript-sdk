import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1KubeVisionUsageSchema,
  type AkuityOrganizationV1KubeVisionUsage,
} from "./akuity-organization-v1-kube-vision-usage.js";

export type AkuityOrganizationV1GetKubeVisionUsageResponse = {
  usage?: AkuityOrganizationV1KubeVisionUsage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubeVisionUsageResponseSchema: Schema<AkuityOrganizationV1GetKubeVisionUsageResponse> =
  s.object<AkuityOrganizationV1GetKubeVisionUsageResponse>(
    {
      usage: s.optional(s.array(s.lazy(() => akuityOrganizationV1KubeVisionUsageSchema))),
    },
    { additionalProperties: s.json() },
  );
