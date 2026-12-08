import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1NamespaceFiller = {
  NamespaceFillerUnspecified: "NAMESPACE_FILLER_UNSPECIFIED",
  NamespaceFillerUsageCpu: "NAMESPACE_FILLER_USAGE_CPU",
  NamespaceFillerUsageMemory: "NAMESPACE_FILLER_USAGE_MEMORY",
  NamespaceFillerUsageToRequestCpu: "NAMESPACE_FILLER_USAGE_TO_REQUEST_CPU",
  NamespaceFillerUsageToRequestMemory: "NAMESPACE_FILLER_USAGE_TO_REQUEST_MEMORY",
} as const;
export type AkuityOrganizationV1NamespaceFiller =
  | (typeof AkuityOrganizationV1NamespaceFiller)[keyof typeof AkuityOrganizationV1NamespaceFiller]
  | (string & {});

export const akuityOrganizationV1NamespaceFillerSchema: EnumSchema<AkuityOrganizationV1NamespaceFiller> =
  s.enumOf<AkuityOrganizationV1NamespaceFiller>(AkuityOrganizationV1NamespaceFiller);
