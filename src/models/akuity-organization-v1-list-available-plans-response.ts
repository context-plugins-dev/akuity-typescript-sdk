import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1PlanSchema,
  type AkuityOrganizationV1Plan,
} from "./akuity-organization-v1-plan.js";

export type AkuityOrganizationV1ListAvailablePlansResponse = {
  plans?: AkuityOrganizationV1Plan[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListAvailablePlansResponseSchema: Schema<AkuityOrganizationV1ListAvailablePlansResponse> =
  s.object<AkuityOrganizationV1ListAvailablePlansResponse>(
    {
      plans: s.optional(s.array(s.lazy(() => akuityOrganizationV1PlanSchema))),
    },
    { additionalProperties: s.json() },
  );
