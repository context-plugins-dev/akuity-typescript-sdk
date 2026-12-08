import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1IncidentStatusSchema,
  type AkuityOrganizationV1IncidentStatus,
} from "./akuity-organization-v1-incident-status.js";

export type AkuityOrganizationV1ResolveIncidentsRequest = {
  application?: string;
  applyToAll?: boolean;
  clusterId?: string;
  incidentIds?: string[];
  incidentStatus?: AkuityOrganizationV1IncidentStatus;
  instanceId?: string;
  kargoInstanceId?: string;
  kargoProject?: string;
  namespace?: string;
  organizationId?: string;
  resolved?: boolean;
  titleContains?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ResolveIncidentsRequestSchema: Schema<AkuityOrganizationV1ResolveIncidentsRequest> =
  s.object<AkuityOrganizationV1ResolveIncidentsRequest>(
    {
      application: s.optional(s.string()),
      applyToAll: s.optional(s.boolean()),
      clusterId: s.optional(s.string()),
      incidentIds: s.optional(s.array(s.string())),
      incidentStatus: s.optional(s.lazy(() => akuityOrganizationV1IncidentStatusSchema)),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      kargoProject: s.optional(s.string()),
      namespace: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      resolved: s.optional(s.boolean()),
      titleContains: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
