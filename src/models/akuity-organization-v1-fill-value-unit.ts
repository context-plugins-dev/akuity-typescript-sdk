import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1FillValueUnit = {
  FillValueUnitUnspecified: "FILL_VALUE_UNIT_UNSPECIFIED",
  FillValueUnitPercentage: "FILL_VALUE_UNIT_PERCENTAGE",
  FillValueUnitCount: "FILL_VALUE_UNIT_COUNT",
} as const;
export type AkuityOrganizationV1FillValueUnit =
  | (typeof AkuityOrganizationV1FillValueUnit)[keyof typeof AkuityOrganizationV1FillValueUnit]
  | (string & {});

export const akuityOrganizationV1FillValueUnitSchema: EnumSchema<AkuityOrganizationV1FillValueUnit> =
  s.enumOf<AkuityOrganizationV1FillValueUnit>(AkuityOrganizationV1FillValueUnit);
