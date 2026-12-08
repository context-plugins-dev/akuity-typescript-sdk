import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1ExtensionInfoExtensionVersionSchema,
  type AkuitySystemV1ExtensionInfoExtensionVersion,
} from "./akuity-system-v1-extension-info-extension-version.js";

export type AkuitySystemV1ExtensionInfo = {
  description?: string;
  home?: string;
  icon?: string;
  id?: string;
  name?: string;
  versions?: AkuitySystemV1ExtensionInfoExtensionVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1ExtensionInfoSchema: Schema<AkuitySystemV1ExtensionInfo> =
  s.object<AkuitySystemV1ExtensionInfo>(
    {
      description: s.optional(s.string()),
      home: s.optional(s.string()),
      icon: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      versions: s.optional(s.array(s.lazy(() => akuitySystemV1ExtensionInfoExtensionVersionSchema))),
    },
    { additionalProperties: s.json() },
  );
