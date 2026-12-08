import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesStatusReconciliationV1AgentUpdateStatus = {
  AgentUpdateStatusUnspecified: "AGENT_UPDATE_STATUS_UNSPECIFIED",
  AgentUpdateStatusUpdated: "AGENT_UPDATE_STATUS_UPDATED",
  AgentUpdateStatusInProgress: "AGENT_UPDATE_STATUS_IN_PROGRESS",
  AgentUpdateStatusDelayed: "AGENT_UPDATE_STATUS_DELAYED",
} as const;
export type AkuityTypesStatusReconciliationV1AgentUpdateStatus =
  | (typeof AkuityTypesStatusReconciliationV1AgentUpdateStatus)[keyof typeof AkuityTypesStatusReconciliationV1AgentUpdateStatus]
  | (string & {});

export const akuityTypesStatusReconciliationV1AgentUpdateStatusSchema: EnumSchema<AkuityTypesStatusReconciliationV1AgentUpdateStatus> =
  s.enumOf<AkuityTypesStatusReconciliationV1AgentUpdateStatus>(
    AkuityTypesStatusReconciliationV1AgentUpdateStatus,
  );
