import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityApikeyV1ApiKeySchema, type AkuityApikeyV1ApiKey } from "./akuity-apikey-v1-api-key.js";

export type AkuityOrganizationV1ListWorkspaceApiKeysResponse = {
  apiKeys?: AkuityApikeyV1ApiKey[];
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListWorkspaceApiKeysResponseSchema: Schema<AkuityOrganizationV1ListWorkspaceApiKeysResponse> =
  s.object<AkuityOrganizationV1ListWorkspaceApiKeysResponse>(
    {
      apiKeys: s.optional(s.array(s.lazy(() => akuityApikeyV1ApiKeySchema))),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
