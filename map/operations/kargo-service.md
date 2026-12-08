<!-- Generated file — do not edit; regenerated with the SDK. -->

# KargoService — operations

Accessor: `client.kargoService` · Source: `src/resources/kargo-service.ts` · 51 operations · Request and error types: namespace `KargoService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `akuity`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### kargoServiceApplyKargoInstance

- **Signature**: `kargoServiceApplyKargoInstance(request: KargoService.KargoServiceApplyKargoInstanceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceApplyKargoInstanceError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}/apply`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceApplyKargoInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceApplyKargoInstanceRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1ApplyKargoInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1ApplyKargoInstanceRequest` | `akuityKargoV1ApplyKargoInstanceRequestSchema` | `src/models/akuity-kargo-v1-apply-kargo-instance-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceCreateKargoInstance

- **Signature**: `kargoServiceCreateKargoInstance(request: KargoService.KargoServiceCreateKargoInstanceRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1CreateKargoInstanceResponse, KargoService.KargoServiceCreateKargoInstanceError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1CreateKargoInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceCreateKargoInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceCreateKargoInstanceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1CreateKargoInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1CreateKargoInstanceRequest` | `akuityKargoV1CreateKargoInstanceRequestSchema` | `src/models/akuity-kargo-v1-create-kargo-instance-request.ts` |
| `AkuityKargoV1CreateKargoInstanceResponse` | `akuityKargoV1CreateKargoInstanceResponseSchema` | `src/models/akuity-kargo-v1-create-kargo-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceCreateKargoInstanceAgent

- **Signature**: `kargoServiceCreateKargoInstanceAgent(request: KargoService.KargoServiceCreateKargoInstanceAgentRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1CreateKargoInstanceAgentResponse, KargoService.KargoServiceCreateKargoInstanceAgentError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1CreateKargoInstanceAgentResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceCreateKargoInstanceAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceCreateKargoInstanceAgentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1CreateKargoInstanceAgentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1CreateKargoInstanceAgentRequest` | `akuityKargoV1CreateKargoInstanceAgentRequestSchema` | `src/models/akuity-kargo-v1-create-kargo-instance-agent-request.ts` |
| `AkuityKargoV1CreateKargoInstanceAgentResponse` | `akuityKargoV1CreateKargoInstanceAgentResponseSchema` | `src/models/akuity-kargo-v1-create-kargo-instance-agent-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceCreateKargoInstanceAgent1

- **Signature**: `kargoServiceCreateKargoInstanceAgent1(request: KargoService.KargoServiceCreateKargoInstanceAgent1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1CreateKargoInstanceAgentResponse, KargoService.KargoServiceCreateKargoInstanceAgent1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1CreateKargoInstanceAgentResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceCreateKargoInstanceAgent1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceCreateKargoInstanceAgent1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1CreateKargoInstanceAgentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1CreateKargoInstanceAgentRequest` | `akuityKargoV1CreateKargoInstanceAgentRequestSchema` | `src/models/akuity-kargo-v1-create-kargo-instance-agent-request.ts` |
| `AkuityKargoV1CreateKargoInstanceAgentResponse` | `akuityKargoV1CreateKargoInstanceAgentResponseSchema` | `src/models/akuity-kargo-v1-create-kargo-instance-agent-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceCreateKargoInstance1

- **Signature**: `kargoServiceCreateKargoInstance1(request: KargoService.KargoServiceCreateKargoInstance1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1CreateKargoInstanceResponse, KargoService.KargoServiceCreateKargoInstance1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1CreateKargoInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceCreateKargoInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceCreateKargoInstance1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1CreateKargoInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1CreateKargoInstanceRequest` | `akuityKargoV1CreateKargoInstanceRequestSchema` | `src/models/akuity-kargo-v1-create-kargo-instance-request.ts` |
| `AkuityKargoV1CreateKargoInstanceResponse` | `akuityKargoV1CreateKargoInstanceResponseSchema` | `src/models/akuity-kargo-v1-create-kargo-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceDeleteInstance

- **Signature**: `kargoServiceDeleteInstance(request: KargoService.KargoServiceDeleteInstanceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceDeleteInstanceError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/kargo/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceDeleteInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceDeleteInstanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceDeleteInstanceAgent

- **Signature**: `kargoServiceDeleteInstanceAgent(request: KargoService.KargoServiceDeleteInstanceAgentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceDeleteInstanceAgentError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceDeleteInstanceAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceDeleteInstanceAgentRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceDeleteInstanceAgent1

- **Signature**: `kargoServiceDeleteInstanceAgent1(request: KargoService.KargoServiceDeleteInstanceAgent1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceDeleteInstanceAgent1Error>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceDeleteInstanceAgent1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceDeleteInstanceAgent1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceDeleteInstance1

- **Signature**: `kargoServiceDeleteInstance1(request: KargoService.KargoServiceDeleteInstance1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceDeleteInstance1Error>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceDeleteInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceDeleteInstance1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceExportKargoInstance

- **Signature**: `kargoServiceExportKargoInstance(request: KargoService.KargoServiceExportKargoInstanceRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1ExportKargoInstanceResponse, KargoService.KargoServiceExportKargoInstanceError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}/export`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1ExportKargoInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceExportKargoInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceExportKargoInstanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1ExportKargoInstanceResponse` | `akuityKargoV1ExportKargoInstanceResponseSchema` | `src/models/akuity-kargo-v1-export-kargo-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetInstanceAgentCommand

- **Signature**: `kargoServiceGetInstanceAgentCommand(request: KargoService.KargoServiceGetInstanceAgentCommandRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1GetInstanceAgentCommandResponse, KargoService.KargoServiceGetInstanceAgentCommandError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}/command`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1GetInstanceAgentCommandResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetInstanceAgentCommandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetInstanceAgentCommandRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `locationOrigin` | `query` | — | `string` | no |
| `type` | `query` | — | `string` | no |
| `skipNamespace` | `query` | — | `boolean` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetInstanceAgentCommandResponse` | `akuityKargoV1GetInstanceAgentCommandResponseSchema` | `src/models/akuity-kargo-v1-get-instance-agent-command-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetInstanceAgentCommand1

- **Signature**: `kargoServiceGetInstanceAgentCommand1(request: KargoService.KargoServiceGetInstanceAgentCommand1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetInstanceAgentCommandResponse, KargoService.KargoServiceGetInstanceAgentCommand1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}/command`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1GetInstanceAgentCommandResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetInstanceAgentCommand1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetInstanceAgentCommand1Request` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `locationOrigin` | `query` | — | `string` | no |
| `type` | `query` | — | `string` | no |
| `skipNamespace` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetInstanceAgentCommandResponse` | `akuityKargoV1GetInstanceAgentCommandResponseSchema` | `src/models/akuity-kargo-v1-get-instance-agent-command-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetKargoInstance

- **Signature**: `kargoServiceGetKargoInstance(request: KargoService.KargoServiceGetKargoInstanceRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1GetKargoInstanceResponse, KargoService.KargoServiceGetKargoInstanceError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/kargo/instances/{name}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1GetKargoInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetKargoInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetKargoInstanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetKargoInstanceResponse` | `akuityKargoV1GetKargoInstanceResponseSchema` | `src/models/akuity-kargo-v1-get-kargo-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetKargoInstanceAgent

- **Signature**: `kargoServiceGetKargoInstanceAgent(request: KargoService.KargoServiceGetKargoInstanceAgentRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1GetKargoInstanceAgentResponse, KargoService.KargoServiceGetKargoInstanceAgentError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1GetKargoInstanceAgentResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetKargoInstanceAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetKargoInstanceAgentRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetKargoInstanceAgentResponse` | `akuityKargoV1GetKargoInstanceAgentResponseSchema` | `src/models/akuity-kargo-v1-get-kargo-instance-agent-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetKargoInstanceAgentManifests

- **Signature**: `kargoServiceGetKargoInstanceAgentManifests(request: KargoService.KargoServiceGetKargoInstanceAgentManifestsRequest, options?: RequestOptions): ApiPromise<string, KargoService.KargoServiceGetKargoInstanceAgentManifestsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}/manifests`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetKargoInstanceAgentManifestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetKargoInstanceAgentManifestsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `skipNamespace` | `query` | — | `boolean` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetKargoInstanceAgentManifests1

- **Signature**: `kargoServiceGetKargoInstanceAgentManifests1(request: KargoService.KargoServiceGetKargoInstanceAgentManifests1Request, options?: RequestOptions): ApiPromise<string, KargoService.KargoServiceGetKargoInstanceAgentManifests1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}/manifests`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetKargoInstanceAgentManifests1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetKargoInstanceAgentManifests1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `skipNamespace` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetKargoInstanceAgent1

- **Signature**: `kargoServiceGetKargoInstanceAgent1(request: KargoService.KargoServiceGetKargoInstanceAgent1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetKargoInstanceAgentResponse, KargoService.KargoServiceGetKargoInstanceAgent1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1GetKargoInstanceAgentResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetKargoInstanceAgent1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetKargoInstanceAgent1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetKargoInstanceAgentResponse` | `akuityKargoV1GetKargoInstanceAgentResponseSchema` | `src/models/akuity-kargo-v1-get-kargo-instance-agent-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetKargoInstance1

- **Signature**: `kargoServiceGetKargoInstance1(request: KargoService.KargoServiceGetKargoInstance1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetKargoInstanceResponse, KargoService.KargoServiceGetKargoInstance1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{name}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1GetKargoInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetKargoInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetKargoInstance1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetKargoInstanceResponse` | `akuityKargoV1GetKargoInstanceResponseSchema` | `src/models/akuity-kargo-v1-get-kargo-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetPromotionEvents

- **Signature**: `kargoServiceGetPromotionEvents(request: KargoService.KargoServiceGetPromotionEventsRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1GetPromotionEventsResponse, KargoService.KargoServiceGetPromotionEventsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances/promotions-events`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetPromotionEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetPromotionEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetPromotionEventsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetPromotionEventsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetPromotionEventsRequest` | `akuityKargoV1GetPromotionEventsRequestSchema` | `src/models/akuity-kargo-v1-get-promotion-events-request.ts` |
| `AkuityKargoV1GetPromotionEventsResponse` | `akuityKargoV1GetPromotionEventsResponseSchema` | `src/models/akuity-kargo-v1-get-promotion-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetPromotionEvents1

- **Signature**: `kargoServiceGetPromotionEvents1(request: KargoService.KargoServiceGetPromotionEvents1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetPromotionEventsResponse, KargoService.KargoServiceGetPromotionEvents1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/promotions-events`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetPromotionEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetPromotionEvents1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetPromotionEvents1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetPromotionEventsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetPromotionEventsRequest` | `akuityKargoV1GetPromotionEventsRequestSchema` | `src/models/akuity-kargo-v1-get-promotion-events-request.ts` |
| `AkuityKargoV1GetPromotionEventsResponse` | `akuityKargoV1GetPromotionEventsResponseSchema` | `src/models/akuity-kargo-v1-get-promotion-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetPromotionEvents2

- **Signature**: `kargoServiceGetPromotionEvents2(request: KargoService.KargoServiceGetPromotionEvents2Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetPromotionEventsResponse, KargoService.KargoServiceGetPromotionEvents2Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/kargo/instances/promotions-events`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetPromotionEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetPromotionEvents2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetPromotionEvents2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetPromotionEventsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetPromotionEventsRequest` | `akuityKargoV1GetPromotionEventsRequestSchema` | `src/models/akuity-kargo-v1-get-promotion-events-request.ts` |
| `AkuityKargoV1GetPromotionEventsResponse` | `akuityKargoV1GetPromotionEventsResponseSchema` | `src/models/akuity-kargo-v1-get-promotion-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetPromotionStats

- **Signature**: `kargoServiceGetPromotionStats(request: KargoService.KargoServiceGetPromotionStatsRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1GetPromotionStatsResponse, KargoService.KargoServiceGetPromotionStatsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances/promotions-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetPromotionStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetPromotionStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetPromotionStatsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetPromotionStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetPromotionStatsRequest` | `akuityKargoV1GetPromotionStatsRequestSchema` | `src/models/akuity-kargo-v1-get-promotion-stats-request.ts` |
| `AkuityKargoV1GetPromotionStatsResponse` | `akuityKargoV1GetPromotionStatsResponseSchema` | `src/models/akuity-kargo-v1-get-promotion-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetPromotionStats1

- **Signature**: `kargoServiceGetPromotionStats1(request: KargoService.KargoServiceGetPromotionStats1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetPromotionStatsResponse, KargoService.KargoServiceGetPromotionStats1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/promotions-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetPromotionStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetPromotionStats1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetPromotionStats1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetPromotionStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetPromotionStatsRequest` | `akuityKargoV1GetPromotionStatsRequestSchema` | `src/models/akuity-kargo-v1-get-promotion-stats-request.ts` |
| `AkuityKargoV1GetPromotionStatsResponse` | `akuityKargoV1GetPromotionStatsResponseSchema` | `src/models/akuity-kargo-v1-get-promotion-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetPromotionStats2

- **Signature**: `kargoServiceGetPromotionStats2(request: KargoService.KargoServiceGetPromotionStats2Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetPromotionStatsResponse, KargoService.KargoServiceGetPromotionStats2Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/kargo/instances/promotions-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetPromotionStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetPromotionStats2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetPromotionStats2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetPromotionStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetPromotionStatsRequest` | `akuityKargoV1GetPromotionStatsRequestSchema` | `src/models/akuity-kargo-v1-get-promotion-stats-request.ts` |
| `AkuityKargoV1GetPromotionStatsResponse` | `akuityKargoV1GetPromotionStatsResponseSchema` | `src/models/akuity-kargo-v1-get-promotion-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetStageSpecificStats

- **Signature**: `kargoServiceGetStageSpecificStats(request: KargoService.KargoServiceGetStageSpecificStatsRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1GetStageSpecificStatsResponse, KargoService.KargoServiceGetStageSpecificStatsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances/stage-specific-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetStageSpecificStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetStageSpecificStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetStageSpecificStatsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetStageSpecificStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetStageSpecificStatsRequest` | `akuityKargoV1GetStageSpecificStatsRequestSchema` | `src/models/akuity-kargo-v1-get-stage-specific-stats-request.ts` |
| `AkuityKargoV1GetStageSpecificStatsResponse` | `akuityKargoV1GetStageSpecificStatsResponseSchema` | `src/models/akuity-kargo-v1-get-stage-specific-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetStageSpecificStats1

- **Signature**: `kargoServiceGetStageSpecificStats1(request: KargoService.KargoServiceGetStageSpecificStats1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetStageSpecificStatsResponse, KargoService.KargoServiceGetStageSpecificStats1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/stage-specific-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetStageSpecificStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetStageSpecificStats1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetStageSpecificStats1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetStageSpecificStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetStageSpecificStatsRequest` | `akuityKargoV1GetStageSpecificStatsRequestSchema` | `src/models/akuity-kargo-v1-get-stage-specific-stats-request.ts` |
| `AkuityKargoV1GetStageSpecificStatsResponse` | `akuityKargoV1GetStageSpecificStatsResponseSchema` | `src/models/akuity-kargo-v1-get-stage-specific-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceGetStageSpecificStats2

- **Signature**: `kargoServiceGetStageSpecificStats2(request: KargoService.KargoServiceGetStageSpecificStats2Request, options?: RequestOptions): ApiPromise<AkuityKargoV1GetStageSpecificStatsResponse, KargoService.KargoServiceGetStageSpecificStats2Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/kargo/instances/stage-specific-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1GetStageSpecificStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceGetStageSpecificStats2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceGetStageSpecificStats2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1GetStageSpecificStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1GetStageSpecificStatsRequest` | `akuityKargoV1GetStageSpecificStatsRequestSchema` | `src/models/akuity-kargo-v1-get-stage-specific-stats-request.ts` |
| `AkuityKargoV1GetStageSpecificStatsResponse` | `akuityKargoV1GetStageSpecificStatsResponseSchema` | `src/models/akuity-kargo-v1-get-stage-specific-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceListKargoInstanceAgents

- **Signature**: `kargoServiceListKargoInstanceAgents(request: KargoService.KargoServiceListKargoInstanceAgentsRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1ListKargoInstanceAgentsResponse, KargoService.KargoServiceListKargoInstanceAgentsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1ListKargoInstanceAgentsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceListKargoInstanceAgentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceListKargoInstanceAgentsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1ListKargoInstanceAgentsResponse` | `akuityKargoV1ListKargoInstanceAgentsResponseSchema` | `src/models/akuity-kargo-v1-list-kargo-instance-agents-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceListKargoInstanceAgents1

- **Signature**: `kargoServiceListKargoInstanceAgents1(request: KargoService.KargoServiceListKargoInstanceAgents1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1ListKargoInstanceAgentsResponse, KargoService.KargoServiceListKargoInstanceAgents1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1ListKargoInstanceAgentsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceListKargoInstanceAgents1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceListKargoInstanceAgents1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1ListKargoInstanceAgentsResponse` | `akuityKargoV1ListKargoInstanceAgentsResponseSchema` | `src/models/akuity-kargo-v1-list-kargo-instance-agents-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceListKargoInstances

- **Signature**: `kargoServiceListKargoInstances(request: KargoService.KargoServiceListKargoInstancesRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1ListKargoInstancesResponse, KargoService.KargoServiceListKargoInstancesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/kargo/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1ListKargoInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceListKargoInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceListKargoInstancesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1ListKargoInstancesResponse` | `akuityKargoV1ListKargoInstancesResponseSchema` | `src/models/akuity-kargo-v1-list-kargo-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceListKargoInstances1

- **Signature**: `kargoServiceListKargoInstances1(request: KargoService.KargoServiceListKargoInstances1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1ListKargoInstancesResponse, KargoService.KargoServiceListKargoInstances1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1ListKargoInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceListKargoInstances1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceListKargoInstances1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1ListKargoInstancesResponse` | `akuityKargoV1ListKargoInstancesResponseSchema` | `src/models/akuity-kargo-v1-list-kargo-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServicePatchKargoInstance

- **Signature**: `kargoServicePatchKargoInstance(request: KargoService.KargoServicePatchKargoInstanceRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1PatchKargoInstanceResponse, KargoService.KargoServicePatchKargoInstanceError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/kargo/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1PatchKargoInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServicePatchKargoInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServicePatchKargoInstanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1PatchKargoInstanceResponse` | `akuityKargoV1PatchKargoInstanceResponseSchema` | `src/models/akuity-kargo-v1-patch-kargo-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServicePatchKargoInstance1

- **Signature**: `kargoServicePatchKargoInstance1(request: KargoService.KargoServicePatchKargoInstance1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1PatchKargoInstanceResponse, KargoService.KargoServicePatchKargoInstance1Error>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1PatchKargoInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServicePatchKargoInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServicePatchKargoInstance1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1PatchKargoInstanceResponse` | `akuityKargoV1PatchKargoInstanceResponseSchema` | `src/models/akuity-kargo-v1-patch-kargo-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceRegenerateManifests

- **Signature**: `kargoServiceRegenerateManifests(request: KargoService.KargoServiceRegenerateManifestsRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1RegenerateManifestsResponse, KargoService.KargoServiceRegenerateManifestsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/regenerate-manifests`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1RegenerateManifestsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceRegenerateManifestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceRegenerateManifestsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1RegenerateManifestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1RegenerateManifestsRequest` | `akuityKargoV1RegenerateManifestsRequestSchema` | `src/models/akuity-kargo-v1-regenerate-manifests-request.ts` |
| `AkuityKargoV1RegenerateManifestsResponse` | `akuityKargoV1RegenerateManifestsResponseSchema` | `src/models/akuity-kargo-v1-regenerate-manifests-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceRegenerateManifests1

- **Signature**: `kargoServiceRegenerateManifests1(request: KargoService.KargoServiceRegenerateManifests1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1RegenerateManifestsResponse, KargoService.KargoServiceRegenerateManifests1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/regenerate-manifests`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1RegenerateManifestsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceRegenerateManifests1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceRegenerateManifests1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1RegenerateManifestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1RegenerateManifestsRequest` | `akuityKargoV1RegenerateManifestsRequestSchema` | `src/models/akuity-kargo-v1-regenerate-manifests-request.ts` |
| `AkuityKargoV1RegenerateManifestsResponse` | `akuityKargoV1RegenerateManifestsResponseSchema` | `src/models/akuity-kargo-v1-regenerate-manifests-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceRotateInstanceAgentCredentials

- **Signature**: `kargoServiceRotateInstanceAgentCredentials(request: KargoService.KargoServiceRotateInstanceAgentCredentialsRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1RotateInstanceAgentCredentialsResponse, KargoService.KargoServiceRotateInstanceAgentCredentialsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/rotate-credentials`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1RotateInstanceAgentCredentialsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceRotateInstanceAgentCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceRotateInstanceAgentCredentialsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1RotateInstanceAgentCredentialsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1RotateInstanceAgentCredentialsRequest` | `akuityKargoV1RotateInstanceAgentCredentialsRequestSchema` | `src/models/akuity-kargo-v1-rotate-instance-agent-credentials-request.ts` |
| `AkuityKargoV1RotateInstanceAgentCredentialsResponse` | `akuityKargoV1RotateInstanceAgentCredentialsResponseSchema` | `src/models/akuity-kargo-v1-rotate-instance-agent-credentials-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceRotateInstanceAgentCredentials1

- **Signature**: `kargoServiceRotateInstanceAgentCredentials1(request: KargoService.KargoServiceRotateInstanceAgentCredentials1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1RotateInstanceAgentCredentialsResponse, KargoService.KargoServiceRotateInstanceAgentCredentials1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/rotate-credentials`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1RotateInstanceAgentCredentialsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceRotateInstanceAgentCredentials1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceRotateInstanceAgentCredentials1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1RotateInstanceAgentCredentialsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1RotateInstanceAgentCredentialsRequest` | `akuityKargoV1RotateInstanceAgentCredentialsRequestSchema` | `src/models/akuity-kargo-v1-rotate-instance-agent-credentials-request.ts` |
| `AkuityKargoV1RotateInstanceAgentCredentialsResponse` | `akuityKargoV1RotateInstanceAgentCredentialsResponseSchema` | `src/models/akuity-kargo-v1-rotate-instance-agent-credentials-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceSetAgentMaintenanceMode

- **Signature**: `kargoServiceSetAgentMaintenanceMode(request: KargoService.KargoServiceSetAgentMaintenanceModeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceSetAgentMaintenanceModeError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/set-maintenance-mode`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceSetAgentMaintenanceModeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceSetAgentMaintenanceModeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1SetAgentMaintenanceModeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1SetAgentMaintenanceModeRequest` | `akuityKargoV1SetAgentMaintenanceModeRequestSchema` | `src/models/akuity-kargo-v1-set-agent-maintenance-mode-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceSetAgentMaintenanceMode1

- **Signature**: `kargoServiceSetAgentMaintenanceMode1(request: KargoService.KargoServiceSetAgentMaintenanceMode1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceSetAgentMaintenanceMode1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/set-maintenance-mode`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceSetAgentMaintenanceMode1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceSetAgentMaintenanceMode1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1SetAgentMaintenanceModeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1SetAgentMaintenanceModeRequest` | `akuityKargoV1SetAgentMaintenanceModeRequestSchema` | `src/models/akuity-kargo-v1-set-agent-maintenance-mode-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceUpdateInstanceAgentVersion

- **Signature**: `kargoServiceUpdateInstanceAgentVersion(request: KargoService.KargoServiceUpdateInstanceAgentVersionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceUpdateInstanceAgentVersionError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/version`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceUpdateInstanceAgentVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceUpdateInstanceAgentVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1UpdateInstanceAgentVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1UpdateInstanceAgentVersionRequest` | `akuityKargoV1UpdateInstanceAgentVersionRequestSchema` | `src/models/akuity-kargo-v1-update-instance-agent-version-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceUpdateInstanceAgentVersion1

- **Signature**: `kargoServiceUpdateInstanceAgentVersion1(request: KargoService.KargoServiceUpdateInstanceAgentVersion1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceUpdateInstanceAgentVersion1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/version`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceUpdateInstanceAgentVersion1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceUpdateInstanceAgentVersion1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1UpdateInstanceAgentVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1UpdateInstanceAgentVersionRequest` | `akuityKargoV1UpdateInstanceAgentVersionRequestSchema` | `src/models/akuity-kargo-v1-update-instance-agent-version-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceUpdateKargoInstanceAgent

- **Signature**: `kargoServiceUpdateKargoInstanceAgent(request: KargoService.KargoServiceUpdateKargoInstanceAgentRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1UpdateKargoInstanceAgentResponse, KargoService.KargoServiceUpdateKargoInstanceAgentError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1UpdateKargoInstanceAgentResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceUpdateKargoInstanceAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceUpdateKargoInstanceAgentRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1UpdateKargoInstanceAgentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1UpdateKargoInstanceAgentRequest` | `akuityKargoV1UpdateKargoInstanceAgentRequestSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-agent-request.ts` |
| `AkuityKargoV1UpdateKargoInstanceAgentResponse` | `akuityKargoV1UpdateKargoInstanceAgentResponseSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-agent-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceUpdateKargoInstanceAgent1

- **Signature**: `kargoServiceUpdateKargoInstanceAgent1(request: KargoService.KargoServiceUpdateKargoInstanceAgent1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1UpdateKargoInstanceAgentResponse, KargoService.KargoServiceUpdateKargoInstanceAgent1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1UpdateKargoInstanceAgentResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceUpdateKargoInstanceAgent1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceUpdateKargoInstanceAgent1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1UpdateKargoInstanceAgentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1UpdateKargoInstanceAgentRequest` | `akuityKargoV1UpdateKargoInstanceAgentRequestSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-agent-request.ts` |
| `AkuityKargoV1UpdateKargoInstanceAgentResponse` | `akuityKargoV1UpdateKargoInstanceAgentResponseSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-agent-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceUpdateKargoInstanceAgents

- **Signature**: `kargoServiceUpdateKargoInstanceAgents(request: KargoService.KargoServiceUpdateKargoInstanceAgentsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceUpdateKargoInstanceAgentsError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceUpdateKargoInstanceAgentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceUpdateKargoInstanceAgentsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1UpdateKargoInstanceAgentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1UpdateKargoInstanceAgentsRequest` | `akuityKargoV1UpdateKargoInstanceAgentsRequestSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-agents-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceUpdateKargoInstanceAgents1

- **Signature**: `kargoServiceUpdateKargoInstanceAgents1(request: KargoService.KargoServiceUpdateKargoInstanceAgents1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, KargoService.KargoServiceUpdateKargoInstanceAgents1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceUpdateKargoInstanceAgents1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceUpdateKargoInstanceAgents1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1UpdateKargoInstanceAgentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1UpdateKargoInstanceAgentsRequest` | `akuityKargoV1UpdateKargoInstanceAgentsRequestSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-agents-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceUpdateKargoInstanceWorkspace

- **Signature**: `kargoServiceUpdateKargoInstanceWorkspace(request: KargoService.KargoServiceUpdateKargoInstanceWorkspaceRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1UpdateKargoInstanceWorkspaceResponse, KargoService.KargoServiceUpdateKargoInstanceWorkspaceError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/kargo/instances/{id}/transfer`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1UpdateKargoInstanceWorkspaceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceUpdateKargoInstanceWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceUpdateKargoInstanceWorkspaceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1UpdateKargoInstanceWorkspaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1UpdateKargoInstanceWorkspaceRequest` | `akuityKargoV1UpdateKargoInstanceWorkspaceRequestSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-workspace-request.ts` |
| `AkuityKargoV1UpdateKargoInstanceWorkspaceResponse` | `akuityKargoV1UpdateKargoInstanceWorkspaceResponseSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-workspace-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceUpdateKargoInstanceWorkspace1

- **Signature**: `kargoServiceUpdateKargoInstanceWorkspace1(request: KargoService.KargoServiceUpdateKargoInstanceWorkspace1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1UpdateKargoInstanceWorkspaceResponse, KargoService.KargoServiceUpdateKargoInstanceWorkspace1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}/transfer`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityKargoV1UpdateKargoInstanceWorkspaceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceUpdateKargoInstanceWorkspace1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceUpdateKargoInstanceWorkspace1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityKargoV1UpdateKargoInstanceWorkspaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1UpdateKargoInstanceWorkspaceRequest` | `akuityKargoV1UpdateKargoInstanceWorkspaceRequestSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-workspace-request.ts` |
| `AkuityKargoV1UpdateKargoInstanceWorkspaceResponse` | `akuityKargoV1UpdateKargoInstanceWorkspaceResponseSchema` | `src/models/akuity-kargo-v1-update-kargo-instance-workspace-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceWatchKargoInstanceAgents

- **Signature**: `kargoServiceWatchKargoInstanceAgents(request: KargoService.KargoServiceWatchKargoInstanceAgentsRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1WatchKargoInstanceAgentsResponse, KargoService.KargoServiceWatchKargoInstanceAgentsError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/kargo/instances/{instance_id}/agents`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1WatchKargoInstanceAgentsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceWatchKargoInstanceAgentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceWatchKargoInstanceAgentsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `agentId` | `query` | — | `string` | no |
| `minAgentName` | `query` | — | `string` | no |
| `maxAgentName` | `query` | — | `string` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1WatchKargoInstanceAgentsResponse` | `akuityKargoV1WatchKargoInstanceAgentsResponseSchema` | `src/models/akuity-kargo-v1-watch-kargo-instance-agents-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceWatchKargoInstanceAgents1

- **Signature**: `kargoServiceWatchKargoInstanceAgents1(request: KargoService.KargoServiceWatchKargoInstanceAgents1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1WatchKargoInstanceAgentsResponse, KargoService.KargoServiceWatchKargoInstanceAgents1Error>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1WatchKargoInstanceAgentsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceWatchKargoInstanceAgents1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceWatchKargoInstanceAgents1Request` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `agentId` | `query` | — | `string` | no |
| `minAgentName` | `query` | — | `string` | no |
| `maxAgentName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1WatchKargoInstanceAgentsResponse` | `akuityKargoV1WatchKargoInstanceAgentsResponseSchema` | `src/models/akuity-kargo-v1-watch-kargo-instance-agents-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceWatchKargoInstances

- **Signature**: `kargoServiceWatchKargoInstances(request: KargoService.KargoServiceWatchKargoInstancesRequest, options?: RequestOptions): ApiPromise<AkuityKargoV1WatchKargoInstancesResponse, KargoService.KargoServiceWatchKargoInstancesError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/kargo/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1WatchKargoInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceWatchKargoInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceWatchKargoInstancesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1WatchKargoInstancesResponse` | `akuityKargoV1WatchKargoInstancesResponseSchema` | `src/models/akuity-kargo-v1-watch-kargo-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### kargoServiceWatchKargoInstances1

- **Signature**: `kargoServiceWatchKargoInstances1(request: KargoService.KargoServiceWatchKargoInstances1Request, options?: RequestOptions): ApiPromise<AkuityKargoV1WatchKargoInstancesResponse, KargoService.KargoServiceWatchKargoInstances1Error>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityKargoV1WatchKargoInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `KargoService.KargoServiceWatchKargoInstances1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KargoService.KargoServiceWatchKargoInstances1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityKargoV1WatchKargoInstancesResponse` | `akuityKargoV1WatchKargoInstancesResponseSchema` | `src/models/akuity-kargo-v1-watch-kargo-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

