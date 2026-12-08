import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesFeaturesV1FeatureStatusesSchema,
  type AkuityTypesFeaturesV1FeatureStatuses,
} from "./akuity-types-features-v1-feature-statuses.js";

export type AkuityOrganizationV1GetFeatureStatusesResponse = {
  featureStatuses?: AkuityTypesFeaturesV1FeatureStatuses;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetFeatureStatusesResponseSchema: Schema<AkuityOrganizationV1GetFeatureStatusesResponse> =
  s.object<AkuityOrganizationV1GetFeatureStatusesResponse>(
    {
      featureStatuses: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusesSchema)),
    },
    { additionalProperties: s.json() },
  );
