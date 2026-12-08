<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApiKeyService — operations

Accessor: `client.apiKeyService` · Source: `src/resources/api-key-service.ts` · 6 operations · Request and error types: namespace `ApiKeyService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `akuity`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### apiKeyServiceDeleteApiKey

- **Signature**: `apiKeyServiceDeleteApiKey(request: ApiKeyService.ApiKeyServiceDeleteApiKeyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiKeyService.ApiKeyServiceDeleteApiKeyError>`
- **Wire**: `DELETE /api/v1/apikeys/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ApiKeyService.ApiKeyServiceDeleteApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeyService.ApiKeyServiceDeleteApiKeyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### apiKeyServiceDeleteWorkspaceApiKey

- **Signature**: `apiKeyServiceDeleteWorkspaceApiKey(request: ApiKeyService.ApiKeyServiceDeleteWorkspaceApiKeyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiKeyService.ApiKeyServiceDeleteWorkspaceApiKeyError>`
- **Wire**: `DELETE /api/v1/organizations/{organization_id}/workspaces/{workspace_id}/apikeys/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ApiKeyService.ApiKeyServiceDeleteWorkspaceApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeyService.ApiKeyServiceDeleteWorkspaceApiKeyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### apiKeyServiceGetApiKey

- **Signature**: `apiKeyServiceGetApiKey(request: ApiKeyService.ApiKeyServiceGetApiKeyRequest, options?: RequestOptions): ApiPromise<AkuityApikeyV1GetApiKeyResponse, ApiKeyService.ApiKeyServiceGetApiKeyError>`
- **Wire**: `GET /api/v1/apikeys/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityApikeyV1GetApiKeyResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ApiKeyService.ApiKeyServiceGetApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeyService.ApiKeyServiceGetApiKeyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityApikeyV1GetApiKeyResponse` | `akuityApikeyV1GetApiKeyResponseSchema` | `src/models/akuity-apikey-v1-get-api-key-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### apiKeyServiceGetWorkspaceApiKey

- **Signature**: `apiKeyServiceGetWorkspaceApiKey(request: ApiKeyService.ApiKeyServiceGetWorkspaceApiKeyRequest, options?: RequestOptions): ApiPromise<AkuityApikeyV1GetWorkspaceApiKeyResponse, ApiKeyService.ApiKeyServiceGetWorkspaceApiKeyError>`
- **Wire**: `GET /api/v1/organizations/{organization_id}/workspaces/{workspace_id}/apikeys/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityApikeyV1GetWorkspaceApiKeyResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ApiKeyService.ApiKeyServiceGetWorkspaceApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeyService.ApiKeyServiceGetWorkspaceApiKeyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityApikeyV1GetWorkspaceApiKeyResponse` | `akuityApikeyV1GetWorkspaceApiKeyResponseSchema` | `src/models/akuity-apikey-v1-get-workspace-api-key-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### apiKeyServiceRegenerateApiKeySecret

- **Signature**: `apiKeyServiceRegenerateApiKeySecret(request: ApiKeyService.ApiKeyServiceRegenerateApiKeySecretRequest, options?: RequestOptions): ApiPromise<AkuityApikeyV1RegenerateApiKeySecretResponse, ApiKeyService.ApiKeyServiceRegenerateApiKeySecretError>`
- **Wire**: `POST /api/v1/apikeys/{id}/regenerate`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityApikeyV1RegenerateApiKeySecretResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ApiKeyService.ApiKeyServiceRegenerateApiKeySecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeyService.ApiKeyServiceRegenerateApiKeySecretRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityApikeyV1RegenerateApiKeySecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityApikeyV1RegenerateApiKeySecretRequest` | `akuityApikeyV1RegenerateApiKeySecretRequestSchema` | `src/models/akuity-apikey-v1-regenerate-api-key-secret-request.ts` |
| `AkuityApikeyV1RegenerateApiKeySecretResponse` | `akuityApikeyV1RegenerateApiKeySecretResponseSchema` | `src/models/akuity-apikey-v1-regenerate-api-key-secret-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### apiKeyServiceRegenerateWorkspaceApiKeySecret

- **Signature**: `apiKeyServiceRegenerateWorkspaceApiKeySecret(request: ApiKeyService.ApiKeyServiceRegenerateWorkspaceApiKeySecretRequest, options?: RequestOptions): ApiPromise<AkuityApikeyV1RegenerateWorkspaceApiKeySecretResponse, ApiKeyService.ApiKeyServiceRegenerateWorkspaceApiKeySecretError>`
- **Wire**: `POST /api/v1/organizations/{organization_id}/workspaces/{workspace_id}/apikeys/{id}/regenerate`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityApikeyV1RegenerateWorkspaceApiKeySecretResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ApiKeyService.ApiKeyServiceRegenerateWorkspaceApiKeySecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeyService.ApiKeyServiceRegenerateWorkspaceApiKeySecretRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityApikeyV1RegenerateWorkspaceApiKeySecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityApikeyV1RegenerateWorkspaceApiKeySecretRequest` | `akuityApikeyV1RegenerateWorkspaceApiKeySecretRequestSchema` | `src/models/akuity-apikey-v1-regenerate-workspace-api-key-secret-request.ts` |
| `AkuityApikeyV1RegenerateWorkspaceApiKeySecretResponse` | `akuityApikeyV1RegenerateWorkspaceApiKeySecretResponseSchema` | `src/models/akuity-apikey-v1-regenerate-workspace-api-key-secret-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

