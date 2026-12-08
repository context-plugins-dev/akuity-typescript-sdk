import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesStatusHealthV1TenantPhaseSchema,
  type AkuityTypesStatusHealthV1TenantPhase,
} from "./akuity-types-status-health-v1-tenant-phase.js";

export type AkuityTypesStatusHealthV1AgentHealthStatus = {
  message?: string;
  observedGeneration?: string;
  status?: AkuityTypesStatusHealthV1TenantPhase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesStatusHealthV1AgentHealthStatusSchema: Schema<AkuityTypesStatusHealthV1AgentHealthStatus> =
  s.object<AkuityTypesStatusHealthV1AgentHealthStatus>(
    {
      message: s.optional(s.string()),
      observedGeneration: s.optional(s.string()),
      status: s.optional(s.lazy(() => akuityTypesStatusHealthV1TenantPhaseSchema)),
    },
    { additionalProperties: s.json() },
  );
