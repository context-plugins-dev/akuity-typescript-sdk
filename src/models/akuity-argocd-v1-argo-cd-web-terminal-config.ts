import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdWebTerminalConfig = {
  enabled?: boolean;
  shells?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdWebTerminalConfigSchema: Schema<AkuityArgocdV1ArgoCdWebTerminalConfig> =
  s.object<AkuityArgocdV1ArgoCdWebTerminalConfig>(
    {
      enabled: s.optional(s.boolean()),
      shells: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
