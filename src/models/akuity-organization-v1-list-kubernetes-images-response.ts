import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ImageSchema,
  type AkuityOrganizationV1Image,
} from "./akuity-organization-v1-image.js";

export type AkuityOrganizationV1ListKubernetesImagesResponse = {
  count?: number;
  images?: AkuityOrganizationV1Image[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesImagesResponseSchema: Schema<AkuityOrganizationV1ListKubernetesImagesResponse> =
  s.object<AkuityOrganizationV1ListKubernetesImagesResponse>(
    {
      count: s.optional(s.int()),
      images: s.optional(s.array(s.lazy(() => akuityOrganizationV1ImageSchema))),
    },
    { additionalProperties: s.json() },
  );
