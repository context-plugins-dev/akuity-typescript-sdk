import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ArgoCdApplicationSchema,
  type AkuityOrganizationV1ArgoCdApplication,
} from "./akuity-organization-v1-argo-cd-application.js";

export type AkuityOrganizationV1ListArgoCdApplicationsResponse = {
  applications?: AkuityOrganizationV1ArgoCdApplication[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListArgoCdApplicationsResponseSchema: Schema<AkuityOrganizationV1ListArgoCdApplicationsResponse> =
  s.object<AkuityOrganizationV1ListArgoCdApplicationsResponse>(
    {
      applications: s.optional(s.array(s.lazy(() => akuityOrganizationV1ArgoCdApplicationSchema))),
    },
    { additionalProperties: s.json() },
  );
