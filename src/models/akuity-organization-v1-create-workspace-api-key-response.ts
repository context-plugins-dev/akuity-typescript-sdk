import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityApikeyV1ApiKeySchema, type AkuityApikeyV1ApiKey } from "./akuity-apikey-v1-api-key.js";

export type AkuityOrganizationV1CreateWorkspaceApiKeyResponse = {
  apiKey?: AkuityApikeyV1ApiKey;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateWorkspaceApiKeyResponseSchema: Schema<AkuityOrganizationV1CreateWorkspaceApiKeyResponse> =
  s.object<AkuityOrganizationV1CreateWorkspaceApiKeyResponse>(
    {
      apiKey: s.optional(s.lazy(() => akuityApikeyV1ApiKeySchema)),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
