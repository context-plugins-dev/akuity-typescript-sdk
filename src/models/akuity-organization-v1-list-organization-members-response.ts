import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1OrganizationMemberSchema,
  type AkuityOrganizationV1OrganizationMember,
} from "./akuity-organization-v1-organization-member.js";

export type AkuityOrganizationV1ListOrganizationMembersResponse = {
  members?: AkuityOrganizationV1OrganizationMember[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListOrganizationMembersResponseSchema: Schema<AkuityOrganizationV1ListOrganizationMembersResponse> =
  s.object<AkuityOrganizationV1ListOrganizationMembersResponse>(
    {
      members: s.optional(s.array(s.lazy(() => akuityOrganizationV1OrganizationMemberSchema))),
    },
    { additionalProperties: s.json() },
  );
