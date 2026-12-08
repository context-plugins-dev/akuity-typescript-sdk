import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1OrganizationSchema,
  type AkuityOrganizationV1Organization,
} from "./akuity-organization-v1-organization.js";

export type AkuityOrganizationV1GetOrganizationResponse = {
  organization?: AkuityOrganizationV1Organization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetOrganizationResponseSchema: Schema<AkuityOrganizationV1GetOrganizationResponse> =
  s.object<AkuityOrganizationV1GetOrganizationResponse>(
    {
      organization: s.optional(s.lazy(() => akuityOrganizationV1OrganizationSchema)),
    },
    { additionalProperties: s.json() },
  );
