import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesStatusHealthV1TenantPhase = {
  TenantPhaseUnspecified: "TENANT_PHASE_UNSPECIFIED",
  TenantPhaseHealthy: "TENANT_PHASE_HEALTHY",
  TenantPhaseProgressing: "TENANT_PHASE_PROGRESSING",
  TenantPhaseDegraded: "TENANT_PHASE_DEGRADED",
  TenantPhaseUnknown: "TENANT_PHASE_UNKNOWN",
} as const;
export type AkuityTypesStatusHealthV1TenantPhase =
  | (typeof AkuityTypesStatusHealthV1TenantPhase)[keyof typeof AkuityTypesStatusHealthV1TenantPhase]
  | (string & {});

export const akuityTypesStatusHealthV1TenantPhaseSchema: EnumSchema<AkuityTypesStatusHealthV1TenantPhase> =
  s.enumOf<AkuityTypesStatusHealthV1TenantPhase>(AkuityTypesStatusHealthV1TenantPhase);
