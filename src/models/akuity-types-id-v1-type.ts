import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesIdV1Type = {
  Unspecified: "UNSPECIFIED",
  Id: "ID",
  Name: "NAME",
} as const;
export type AkuityTypesIdV1Type =
  | (typeof AkuityTypesIdV1Type)[keyof typeof AkuityTypesIdV1Type]
  | (string & {});

export const akuityTypesIdV1TypeSchema: EnumSchema<AkuityTypesIdV1Type> =
  s.enumOf<AkuityTypesIdV1Type>(AkuityTypesIdV1Type);
