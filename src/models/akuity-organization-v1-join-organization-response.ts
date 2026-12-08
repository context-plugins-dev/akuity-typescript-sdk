import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1OrganizationSchema,
  type AkuityOrganizationV1Organization,
} from "./akuity-organization-v1-organization.js";

export type AkuityOrganizationV1JoinOrganizationResponse = {
  organization?: AkuityOrganizationV1Organization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1JoinOrganizationResponseSchema: Schema<AkuityOrganizationV1JoinOrganizationResponse> =
  s.object<AkuityOrganizationV1JoinOrganizationResponse>(
    {
      organization: s.optional(s.lazy(() => akuityOrganizationV1OrganizationSchema)),
    },
    { additionalProperties: s.json() },
  );
