import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1KubernetesPodStatus = {
  KubernetesPodStatusUnspecified: "KUBERNETES_POD_STATUS_UNSPECIFIED",
  KubernetesPodStatusPending: "KUBERNETES_POD_STATUS_PENDING",
  KubernetesPodStatusRunning: "KUBERNETES_POD_STATUS_RUNNING",
  KubernetesPodStatusSucceeded: "KUBERNETES_POD_STATUS_SUCCEEDED",
  KubernetesPodStatusFailed: "KUBERNETES_POD_STATUS_FAILED",
} as const;
export type AkuityOrganizationV1KubernetesPodStatus =
  | (typeof AkuityOrganizationV1KubernetesPodStatus)[keyof typeof AkuityOrganizationV1KubernetesPodStatus]
  | (string & {});

export const akuityOrganizationV1KubernetesPodStatusSchema: EnumSchema<AkuityOrganizationV1KubernetesPodStatus> =
  s.enumOf<AkuityOrganizationV1KubernetesPodStatus>(AkuityOrganizationV1KubernetesPodStatus);
