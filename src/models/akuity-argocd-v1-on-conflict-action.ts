import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1OnConflictAction = {
  OnConflictActionUnspecified: "ON_CONFLICT_ACTION_UNSPECIFIED",
  OnConflictActionSkip: "ON_CONFLICT_ACTION_SKIP",
  OnConflictActionOverwrite: "ON_CONFLICT_ACTION_OVERWRITE",
} as const;
export type AkuityArgocdV1OnConflictAction =
  | (typeof AkuityArgocdV1OnConflictAction)[keyof typeof AkuityArgocdV1OnConflictAction]
  | (string & {});

export const akuityArgocdV1OnConflictActionSchema: EnumSchema<AkuityArgocdV1OnConflictAction> =
  s.enumOf<AkuityArgocdV1OnConflictAction>(AkuityArgocdV1OnConflictAction);
