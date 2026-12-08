import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AgentResourcesSchema,
  type AkuityArgocdV1AgentResources,
} from "./akuity-argocd-v1-agent-resources.js";
import {
  akuityTypesStatusHealthV1AgentAggregatedHealthResponseSchema,
  type AkuityTypesStatusHealthV1AgentAggregatedHealthResponse,
} from "./akuity-types-status-health-v1-agent-aggregated-health-response.js";
import {
  akuityTypesStatusReconciliationV1AgentUpdateStatusSchema,
  type AkuityTypesStatusReconciliationV1AgentUpdateStatus,
} from "./akuity-types-status-reconciliation-v1-agent-update-status.js";

export type AkuityArgocdV1AgentState = {
  agentIds?: string[];
  agentResources?: AkuityArgocdV1AgentResources;
  argoCdVersion?: string;
  lastUserAppliedGeneration?: string;
  observeTime?: Date;
  status?: AkuityTypesStatusHealthV1AgentAggregatedHealthResponse;
  updateStatus?: AkuityTypesStatusReconciliationV1AgentUpdateStatus;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AgentStateSchema: Schema<AkuityArgocdV1AgentState> =
  s.object<AkuityArgocdV1AgentState>(
    {
      agentIds: s.optional(s.array(s.string())),
      agentResources: s.optional(s.lazy(() => akuityArgocdV1AgentResourcesSchema)),
      argoCdVersion: s.optional(s.string()),
      lastUserAppliedGeneration: s.optional(s.string()),
      observeTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => akuityTypesStatusHealthV1AgentAggregatedHealthResponseSchema)),
      updateStatus: s.optional(s.lazy(() => akuityTypesStatusReconciliationV1AgentUpdateStatusSchema)),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
