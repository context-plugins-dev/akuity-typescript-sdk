import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1Incident = {
  application?: string;
  clusterId?: string;
  incidentNumber?: number;
  instanceHostname?: string;
  instanceId?: string;
  namespace?: string;
  resolution?: string;
  resolvedAt?: Date;
  rootCause?: string;
  summary?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1IncidentSchema: Schema<AkuityOrganizationV1Incident> =
  s.object<AkuityOrganizationV1Incident>(
    {
      application: s.optional(s.string()),
      clusterId: s.optional(s.string()),
      incidentNumber: s.optional(s.int()),
      instanceHostname: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      namespace: s.optional(s.string()),
      resolution: s.optional(s.string()),
      resolvedAt: s.optional(s.dateTime()),
      rootCause: s.optional(s.string()),
      summary: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
