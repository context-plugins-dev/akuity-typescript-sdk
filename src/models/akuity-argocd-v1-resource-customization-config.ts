import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ResourceCustomizationConfig = {
  actions?: string;
  group?: string;
  health?: string;
  ignoreDifferences?: string;
  ignoreResourceUpdates?: string;
  kind?: string;
  knownTypeFields?: string;
  useOpenLibs?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ResourceCustomizationConfigSchema: Schema<AkuityArgocdV1ResourceCustomizationConfig> =
  s.object<AkuityArgocdV1ResourceCustomizationConfig>(
    {
      actions: s.optional(s.string()),
      group: s.optional(s.string()),
      health: s.optional(s.string()),
      ignoreDifferences: s.optional(s.string()),
      ignoreResourceUpdates: s.optional(s.string()),
      kind: s.optional(s.string()),
      knownTypeFields: s.optional(s.string()),
      useOpenLibs: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
