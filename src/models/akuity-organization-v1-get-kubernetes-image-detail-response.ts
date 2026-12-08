import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ImageSchema,
  type AkuityOrganizationV1Image,
} from "./akuity-organization-v1-image.js";

export type AkuityOrganizationV1GetKubernetesImageDetailResponse = {
  image?: AkuityOrganizationV1Image;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesImageDetailResponseSchema: Schema<AkuityOrganizationV1GetKubernetesImageDetailResponse> =
  s.object<AkuityOrganizationV1GetKubernetesImageDetailResponse>(
    {
      image: s.optional(s.lazy(() => akuityOrganizationV1ImageSchema)),
    },
    { additionalProperties: s.json() },
  );
