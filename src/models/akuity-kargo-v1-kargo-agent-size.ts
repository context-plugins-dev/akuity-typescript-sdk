import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityKargoV1KargoAgentSize = {
  KargoAgentSizeUnspecified: "KARGO_AGENT_SIZE_UNSPECIFIED",
  KargoAgentSizeSmall: "KARGO_AGENT_SIZE_SMALL",
  KargoAgentSizeMedium: "KARGO_AGENT_SIZE_MEDIUM",
  KargoAgentSizeLarge: "KARGO_AGENT_SIZE_LARGE",
} as const;
export type AkuityKargoV1KargoAgentSize =
  | (typeof AkuityKargoV1KargoAgentSize)[keyof typeof AkuityKargoV1KargoAgentSize]
  | (string & {});

export const akuityKargoV1KargoAgentSizeSchema: EnumSchema<AkuityKargoV1KargoAgentSize> =
  s.enumOf<AkuityKargoV1KargoAgentSize>(AkuityKargoV1KargoAgentSize);
