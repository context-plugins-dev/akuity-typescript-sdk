import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1ComponentVersionSchema,
  type AkuitySystemV1ComponentVersion,
} from "./akuity-system-v1-component-version.js";

export type AkuitySystemV1ListKargoVersionsResponse = {
  kargoVersions?: AkuitySystemV1ComponentVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1ListKargoVersionsResponseSchema: Schema<AkuitySystemV1ListKargoVersionsResponse> =
  s.object<AkuitySystemV1ListKargoVersionsResponse>(
    {
      kargoVersions: s.optional(s.array(s.lazy(() => akuitySystemV1ComponentVersionSchema))),
    },
    { additionalProperties: s.json() },
  );
