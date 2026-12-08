<!-- Generated file — do not edit; regenerated with the SDK. -->

# SystemService — operations

Accessor: `client.systemService` · Source: `src/resources/system-service.ts` · 14 operations · Request and error types: namespace `SystemService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `akuity`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### systemServiceGetAgentVersion

- **Signature**: `systemServiceGetAgentVersion(options?: RequestOptions): ApiPromise<AkuitySystemV1GetAgentVersionResponse, SystemService.SystemServiceGetAgentVersionError>`
- **Wire**: `GET /api/v1/system/agent/version`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1GetAgentVersionResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceGetAgentVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1GetAgentVersionResponse` | `akuitySystemV1GetAgentVersionResponseSchema` | `src/models/akuity-system-v1-get-agent-version-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceGetAnnouncement

- **Signature**: `systemServiceGetAnnouncement(options?: RequestOptions): ApiPromise<AkuitySystemV1GetAnnouncementResponse, SystemService.SystemServiceGetAnnouncementError>`
- **Wire**: `GET /api/v1/announcement`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1GetAnnouncementResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceGetAnnouncementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1GetAnnouncementResponse` | `akuitySystemV1GetAnnouncementResponseSchema` | `src/models/akuity-system-v1-get-announcement-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceGetArgoCdAgentSizeSpec

- **Signature**: `systemServiceGetArgoCdAgentSizeSpec(options?: RequestOptions): ApiPromise<AkuitySystemV1GetArgoCdAgentSizeSpecResponse, SystemService.SystemServiceGetArgoCdAgentSizeSpecError>`
- **Wire**: `GET /api/v1/system/cd/agent-size-spec`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1GetArgoCdAgentSizeSpecResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceGetArgoCdAgentSizeSpecError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1GetArgoCdAgentSizeSpecResponse` | `akuitySystemV1GetArgoCdAgentSizeSpecResponseSchema` | `src/models/akuity-system-v1-get-argo-cd-agent-size-spec-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceGetKargoAgentSizeSpec

- **Signature**: `systemServiceGetKargoAgentSizeSpec(options?: RequestOptions): ApiPromise<AkuitySystemV1GetKargoAgentSizeSpecResponse, SystemService.SystemServiceGetKargoAgentSizeSpecError>`
- **Wire**: `GET /api/v1/system/kargo/agent-size-spec`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1GetKargoAgentSizeSpecResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceGetKargoAgentSizeSpecError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1GetKargoAgentSizeSpecResponse` | `akuitySystemV1GetKargoAgentSizeSpecResponseSchema` | `src/models/akuity-system-v1-get-kargo-agent-size-spec-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceGetSettings

- **Signature**: `systemServiceGetSettings(options?: RequestOptions): ApiPromise<AkuitySystemV1GetSettingsResponse, SystemService.SystemServiceGetSettingsError>`
- **Wire**: `GET /api/v1/system/settings`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1GetSettingsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceGetSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1GetSettingsResponse` | `akuitySystemV1GetSettingsResponseSchema` | `src/models/akuity-system-v1-get-settings-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceGetStatus

- **Signature**: `systemServiceGetStatus(options?: RequestOptions): ApiPromise<AkuitySystemV1GetStatusResponse, SystemService.SystemServiceGetStatusError>`
- **Wire**: `GET /api/v1/system/status`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1GetStatusResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceGetStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1GetStatusResponse` | `akuitySystemV1GetStatusResponseSchema` | `src/models/akuity-system-v1-get-status-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceGetVersion

- **Signature**: `systemServiceGetVersion(options?: RequestOptions): ApiPromise<AkuitySystemV1GetVersionResponse, SystemService.SystemServiceGetVersionError>`
- **Wire**: `GET /api/v1/system/version`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1GetVersionResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceGetVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1GetVersionResponse` | `akuitySystemV1GetVersionResponseSchema` | `src/models/akuity-system-v1-get-version-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceListAgentVersions

- **Signature**: `systemServiceListAgentVersions(options?: RequestOptions): ApiPromise<AkuitySystemV1ListAgentVersionsResponse, SystemService.SystemServiceListAgentVersionsError>`
- **Wire**: `GET /api/v1/system/agent/versions`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1ListAgentVersionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceListAgentVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1ListAgentVersionsResponse` | `akuitySystemV1ListAgentVersionsResponseSchema` | `src/models/akuity-system-v1-list-agent-versions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceListArgoCdExtensions

- **Signature**: `systemServiceListArgoCdExtensions(options?: RequestOptions): ApiPromise<AkuitySystemV1ListArgoCdExtensionsResponse, SystemService.SystemServiceListArgoCdExtensionsError>`
- **Wire**: `GET /api/v1/system/cd/extensions`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1ListArgoCdExtensionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceListArgoCdExtensionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1ListArgoCdExtensionsResponse` | `akuitySystemV1ListArgoCdExtensionsResponseSchema` | `src/models/akuity-system-v1-list-argo-cd-extensions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceListArgoCdImageUpadterVersions

- **Signature**: `systemServiceListArgoCdImageUpadterVersions(options?: RequestOptions): ApiPromise<AkuitySystemV1ListArgoCdImageUpadterVersionsResponse, SystemService.SystemServiceListArgoCdImageUpadterVersionsError>`
- **Wire**: `GET /api/v1/system/image-updater/versions`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1ListArgoCdImageUpadterVersionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceListArgoCdImageUpadterVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1ListArgoCdImageUpadterVersionsResponse` | `akuitySystemV1ListArgoCdImageUpadterVersionsResponseSchema` | `src/models/akuity-system-v1-list-argo-cd-image-upadter-versions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceListArgoCdVersions

- **Signature**: `systemServiceListArgoCdVersions(options?: RequestOptions): ApiPromise<AkuitySystemV1ListArgoCdVersionsResponse, SystemService.SystemServiceListArgoCdVersionsError>`
- **Wire**: `GET /api/v1/system/cd/versions`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1ListArgoCdVersionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceListArgoCdVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1ListArgoCdVersionsResponse` | `akuitySystemV1ListArgoCdVersionsResponseSchema` | `src/models/akuity-system-v1-list-argo-cd-versions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceListKargoVersions

- **Signature**: `systemServiceListKargoVersions(options?: RequestOptions): ApiPromise<AkuitySystemV1ListKargoVersionsResponse, SystemService.SystemServiceListKargoVersionsError>`
- **Wire**: `GET /api/v1/system/kargo/versions`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1ListKargoVersionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceListKargoVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1ListKargoVersionsResponse` | `akuitySystemV1ListKargoVersionsResponseSchema` | `src/models/akuity-system-v1-list-kargo-versions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceListValidEmailEvents

- **Signature**: `systemServiceListValidEmailEvents(options?: RequestOptions): ApiPromise<AkuitySystemV1ListValidEmailEventsResponse, SystemService.SystemServiceListValidEmailEventsError>`
- **Wire**: `GET /api/v1/system/email/valid-events`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1ListValidEmailEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceListValidEmailEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1ListValidEmailEventsResponse` | `akuitySystemV1ListValidEmailEventsResponseSchema` | `src/models/akuity-system-v1-list-valid-email-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### systemServiceListValidWebhookEvents

- **Signature**: `systemServiceListValidWebhookEvents(options?: RequestOptions): ApiPromise<AkuitySystemV1ListValidWebhookEventsResponse, SystemService.SystemServiceListValidWebhookEventsError>`
- **Wire**: `GET /api/v1/system/webhook/valid-events`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuitySystemV1ListValidWebhookEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `SystemService.SystemServiceListValidWebhookEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuitySystemV1ListValidWebhookEventsResponse` | `akuitySystemV1ListValidWebhookEventsResponseSchema` | `src/models/akuity-system-v1-list-valid-webhook-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

