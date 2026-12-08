import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1OrganizationInviteeSchema,
  type AkuityOrganizationV1OrganizationInvitee,
} from "./akuity-organization-v1-organization-invitee.js";

export type AkuityOrganizationV1ListOrganizationInviteesResponse = {
  invitees?: AkuityOrganizationV1OrganizationInvitee[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListOrganizationInviteesResponseSchema: Schema<AkuityOrganizationV1ListOrganizationInviteesResponse> =
  s.object<AkuityOrganizationV1ListOrganizationInviteesResponse>(
    {
      invitees: s.optional(s.array(s.lazy(() => akuityOrganizationV1OrganizationInviteeSchema))),
    },
    { additionalProperties: s.json() },
  );
