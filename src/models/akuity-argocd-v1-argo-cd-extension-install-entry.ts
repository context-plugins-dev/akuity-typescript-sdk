import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdExtensionInstallEntry = {
  id?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdExtensionInstallEntrySchema: Schema<AkuityArgocdV1ArgoCdExtensionInstallEntry> =
  s.object<AkuityArgocdV1ArgoCdExtensionInstallEntry>(
    {
      id: s.optional(s.string()),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
