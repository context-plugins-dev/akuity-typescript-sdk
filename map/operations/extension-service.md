<!-- Generated file — do not edit; regenerated with the SDK. -->

# ExtensionService — operations

Accessor: `client.extensionService` · Source: `src/resources/extension-service.ts` · 6 operations · Request and error types: namespace `ExtensionService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `akuity`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### extensionServiceGetExtensionSettings

- **Signature**: `extensionServiceGetExtensionSettings(options?: RequestOptions): ApiPromise<AkuityExtensionV1GetExtensionSettingsResponse, ExtensionService.ExtensionServiceGetExtensionSettingsError>`
- **Wire**: `GET /ext-api/v1/kargo/extensions/settings`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityExtensionV1GetExtensionSettingsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ExtensionService.ExtensionServiceGetExtensionSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityExtensionV1GetExtensionSettingsResponse` | `akuityExtensionV1GetExtensionSettingsResponseSchema` | `src/models/akuity-extension-v1-get-extension-settings-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### extensionServiceGetKargoAnalysisLogs

- **Signature**: `extensionServiceGetKargoAnalysisLogs(request: ExtensionService.ExtensionServiceGetKargoAnalysisLogsRequest, options?: RequestOptions): ApiPromise<string, ExtensionService.ExtensionServiceGetKargoAnalysisLogsError>`
- **Wire**: `GET /ext-api/v1/kargo/extensions/logs/{project_name}/{analysis_run}/{shard}/{job_namespace}/{job_name}/{container_name}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ExtensionService.ExtensionServiceGetKargoAnalysisLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtensionService.ExtensionServiceGetKargoAnalysisLogsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `projectName` | `path` | `project_name` | `string` | yes |
| `analysisRun` | `path` | `analysis_run` | `string` | yes |
| `shard` | `path` | — | `string` | yes |
| `jobNamespace` | `path` | `job_namespace` | `string` | yes |
| `jobName` | `path` | `job_name` | `string` | yes |
| `containerName` | `path` | `container_name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### extensionServiceGetSyncOperationsEventsForApplication

- **Signature**: `extensionServiceGetSyncOperationsEventsForApplication(request: ExtensionService.ExtensionServiceGetSyncOperationsEventsForApplicationRequest, options?: RequestOptions): ApiPromise<AkuityExtensionV1GetSyncOperationsEventsForApplicationResponse, ExtensionService.ExtensionServiceGetSyncOperationsEventsForApplicationError>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/sync-operations-events`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityExtensionV1GetSyncOperationsEventsForApplicationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ExtensionService.ExtensionServiceGetSyncOperationsEventsForApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtensionService.ExtensionServiceGetSyncOperationsEventsForApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AkuityExtensionV1GetSyncOperationsEventsForApplicationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityExtensionV1GetSyncOperationsEventsForApplicationRequest` | `akuityExtensionV1GetSyncOperationsEventsForApplicationRequestSchema` | `src/models/akuity-extension-v1-get-sync-operations-events-for-application-request.ts` |
| `AkuityExtensionV1GetSyncOperationsEventsForApplicationResponse` | `akuityExtensionV1GetSyncOperationsEventsForApplicationResponseSchema` | `src/models/akuity-extension-v1-get-sync-operations-events-for-application-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### extensionServiceGetSyncOperationsStatsForApplication

- **Signature**: `extensionServiceGetSyncOperationsStatsForApplication(request: ExtensionService.ExtensionServiceGetSyncOperationsStatsForApplicationRequest, options?: RequestOptions): ApiPromise<AkuityExtensionV1GetSyncOperationsStatsForApplicationResponse, ExtensionService.ExtensionServiceGetSyncOperationsStatsForApplicationError>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/sync-operations-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityExtensionV1GetSyncOperationsStatsForApplicationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ExtensionService.ExtensionServiceGetSyncOperationsStatsForApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtensionService.ExtensionServiceGetSyncOperationsStatsForApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AkuityExtensionV1GetSyncOperationsStatsForApplicationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityExtensionV1GetSyncOperationsStatsForApplicationRequest` | `akuityExtensionV1GetSyncOperationsStatsForApplicationRequestSchema` | `src/models/akuity-extension-v1-get-sync-operations-stats-for-application-request.ts` |
| `AkuityExtensionV1GetSyncOperationsStatsForApplicationResponse` | `akuityExtensionV1GetSyncOperationsStatsForApplicationResponseSchema` | `src/models/akuity-extension-v1-get-sync-operations-stats-for-application-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### extensionServiceListAuditRecordForApplication

- **Signature**: `extensionServiceListAuditRecordForApplication(request: ExtensionService.ExtensionServiceListAuditRecordForApplicationRequest, options?: RequestOptions): ApiPromise<AkuityExtensionV1ListAuditRecordForApplicationResponse, ExtensionService.ExtensionServiceListAuditRecordForApplicationError>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/audit-records`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityExtensionV1ListAuditRecordForApplicationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ExtensionService.ExtensionServiceListAuditRecordForApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtensionService.ExtensionServiceListAuditRecordForApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AkuityExtensionV1ListAuditRecordForApplicationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityExtensionV1ListAuditRecordForApplicationRequest` | `akuityExtensionV1ListAuditRecordForApplicationRequestSchema` | `src/models/akuity-extension-v1-list-audit-record-for-application-request.ts` |
| `AkuityExtensionV1ListAuditRecordForApplicationResponse` | `akuityExtensionV1ListAuditRecordForApplicationResponseSchema` | `src/models/akuity-extension-v1-list-audit-record-for-application-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### extensionServiceListAuditRecordForKargoProjects

- **Signature**: `extensionServiceListAuditRecordForKargoProjects(request: ExtensionService.ExtensionServiceListAuditRecordForKargoProjectsRequest, options?: RequestOptions): ApiPromise<AkuityExtensionV1ListAuditRecordForKargoProjectsResponse, ExtensionService.ExtensionServiceListAuditRecordForKargoProjectsError>`
- **Wire**: `POST /ext-api/v1/kargo/extensions/audit-records`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityExtensionV1ListAuditRecordForKargoProjectsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ExtensionService.ExtensionServiceListAuditRecordForKargoProjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtensionService.ExtensionServiceListAuditRecordForKargoProjectsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AkuityExtensionV1ListAuditRecordForKargoProjectsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityExtensionV1ListAuditRecordForKargoProjectsRequest` | `akuityExtensionV1ListAuditRecordForKargoProjectsRequestSchema` | `src/models/akuity-extension-v1-list-audit-record-for-kargo-projects-request.ts` |
| `AkuityExtensionV1ListAuditRecordForKargoProjectsResponse` | `akuityExtensionV1ListAuditRecordForKargoProjectsResponseSchema` | `src/models/akuity-extension-v1-list-audit-record-for-kargo-projects-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

