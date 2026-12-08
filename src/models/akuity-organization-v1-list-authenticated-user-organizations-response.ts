import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1OrganizationSchema,
  type AkuityOrganizationV1Organization,
} from "./akuity-organization-v1-organization.js";

export type AkuityOrganizationV1ListAuthenticatedUserOrganizationsResponse = {
  organizations?: AkuityOrganizationV1Organization[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListAuthenticatedUserOrganizationsResponseSchema: Schema<AkuityOrganizationV1ListAuthenticatedUserOrganizationsResponse> =
  s.object<AkuityOrganizationV1ListAuthenticatedUserOrganizationsResponse>(
    {
      organizations: s.optional(s.array(s.lazy(() => akuityOrganizationV1OrganizationSchema))),
    },
    { additionalProperties: s.json() },
  );
