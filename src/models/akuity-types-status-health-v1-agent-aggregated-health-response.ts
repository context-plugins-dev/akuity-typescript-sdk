import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesStatusHealthV1AgentHealthStatusSchema,
  type AkuityTypesStatusHealthV1AgentHealthStatus,
} from "./akuity-types-status-health-v1-agent-health-status.js";
import {
  akuityTypesStatusHealthV1TenantPhaseSchema,
  type AkuityTypesStatusHealthV1TenantPhase,
} from "./akuity-types-status-health-v1-tenant-phase.js";

export type AkuityTypesStatusHealthV1AgentAggregatedHealthResponse = {
  degraded?: Record<string, AkuityTypesStatusHealthV1AgentHealthStatus>;
  healthy?: Record<string, AkuityTypesStatusHealthV1AgentHealthStatus>;
  minObservedGeneration?: string;
  priorityStatus?: AkuityTypesStatusHealthV1TenantPhase;
  progressing?: Record<string, AkuityTypesStatusHealthV1AgentHealthStatus>;
  unknown?: Record<string, AkuityTypesStatusHealthV1AgentHealthStatus>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesStatusHealthV1AgentAggregatedHealthResponseSchema: Schema<AkuityTypesStatusHealthV1AgentAggregatedHealthResponse> =
  s.object<AkuityTypesStatusHealthV1AgentAggregatedHealthResponse>(
    {
      degraded: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityTypesStatusHealthV1AgentHealthStatusSchema),
        ),
      ),
      healthy: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityTypesStatusHealthV1AgentHealthStatusSchema),
        ),
      ),
      minObservedGeneration: s.optional(s.string()),
      priorityStatus: s.optional(s.lazy(() => akuityTypesStatusHealthV1TenantPhaseSchema)),
      progressing: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityTypesStatusHealthV1AgentHealthStatusSchema),
        ),
      ),
      unknown: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityTypesStatusHealthV1AgentHealthStatusSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
