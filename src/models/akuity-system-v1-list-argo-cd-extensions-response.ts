import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1ExtensionInfoSchema,
  type AkuitySystemV1ExtensionInfo,
} from "./akuity-system-v1-extension-info.js";

export type AkuitySystemV1ListArgoCdExtensionsResponse = {
  extensions?: AkuitySystemV1ExtensionInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1ListArgoCdExtensionsResponseSchema: Schema<AkuitySystemV1ListArgoCdExtensionsResponse> =
  s.object<AkuitySystemV1ListArgoCdExtensionsResponse>(
    {
      extensions: s.optional(s.array(s.lazy(() => akuitySystemV1ExtensionInfoSchema))),
    },
    { additionalProperties: s.json() },
  );
