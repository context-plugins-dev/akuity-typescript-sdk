import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetInstanceClusterCommandResponse = {
  command?: string;
  variables?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceClusterCommandResponseSchema: Schema<AkuityArgocdV1GetInstanceClusterCommandResponse> =
  s.object<AkuityArgocdV1GetInstanceClusterCommandResponse>(
    {
      command: s.optional(s.string()),
      variables: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
