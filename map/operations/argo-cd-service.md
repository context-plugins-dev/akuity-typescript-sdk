<!-- Generated file — do not edit; regenerated with the SDK. -->

# ArgoCdService — operations

Accessor: `client.argoCdService` · Source: `src/resources/argo-cd-service.ts` · 155 operations · Request and error types: namespace `ArgoCdService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `akuity`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### argoCdServiceAddonMarketplaceInstall

- **Signature**: `argoCdServiceAddonMarketplaceInstall(request: ArgoCdService.ArgoCdServiceAddonMarketplaceInstallRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1AddonMarketplaceInstallResponse, ArgoCdService.ArgoCdServiceAddonMarketplaceInstallError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-marketplace-installs`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1AddonMarketplaceInstallResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceAddonMarketplaceInstallError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceAddonMarketplaceInstallRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1AddonMarketplaceInstallRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1AddonMarketplaceInstallRequest` | `akuityArgocdV1AddonMarketplaceInstallRequestSchema` | `src/models/akuity-argocd-v1-addon-marketplace-install-request.ts` |
| `AkuityArgocdV1AddonMarketplaceInstallResponse` | `akuityArgocdV1AddonMarketplaceInstallResponseSchema` | `src/models/akuity-argocd-v1-addon-marketplace-install-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceAddonMarketplaceInstall1

- **Signature**: `argoCdServiceAddonMarketplaceInstall1(request: ArgoCdService.ArgoCdServiceAddonMarketplaceInstall1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1AddonMarketplaceInstallResponse, ArgoCdService.ArgoCdServiceAddonMarketplaceInstall1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-marketplace-installs`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1AddonMarketplaceInstallResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceAddonMarketplaceInstall1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceAddonMarketplaceInstall1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1AddonMarketplaceInstallRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1AddonMarketplaceInstallRequest` | `akuityArgocdV1AddonMarketplaceInstallRequestSchema` | `src/models/akuity-argocd-v1-addon-marketplace-install-request.ts` |
| `AkuityArgocdV1AddonMarketplaceInstallResponse` | `akuityArgocdV1AddonMarketplaceInstallResponseSchema` | `src/models/akuity-argocd-v1-addon-marketplace-install-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceApplyInstance

- **Signature**: `argoCdServiceApplyInstance(request: ArgoCdService.ArgoCdServiceApplyInstanceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceApplyInstanceError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/{id}/apply`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceApplyInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceApplyInstanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1ApplyInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ApplyInstanceRequest` | `akuityArgocdV1ApplyInstanceRequestSchema` | `src/models/akuity-argocd-v1-apply-instance-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceApplyInstance1

- **Signature**: `argoCdServiceApplyInstance1(request: ArgoCdService.ArgoCdServiceApplyInstance1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceApplyInstance1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/apply`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceApplyInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceApplyInstance1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1ApplyInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ApplyInstanceRequest` | `akuityArgocdV1ApplyInstanceRequestSchema` | `src/models/akuity-argocd-v1-apply-instance-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceClearAddonStatusSourceHistory

- **Signature**: `argoCdServiceClearAddonStatusSourceHistory(request: ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistoryRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ClearAddonStatusSourceHistoryResponse, ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistoryError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}/clear-operation-history`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1ClearAddonStatusSourceHistoryResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistoryRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1ClearAddonStatusSourceHistoryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ClearAddonStatusSourceHistoryRequest` | `akuityArgocdV1ClearAddonStatusSourceHistoryRequestSchema` | `src/models/akuity-argocd-v1-clear-addon-status-source-history-request.ts` |
| `AkuityArgocdV1ClearAddonStatusSourceHistoryResponse` | `akuityArgocdV1ClearAddonStatusSourceHistoryResponseSchema` | `src/models/akuity-argocd-v1-clear-addon-status-source-history-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceClearAddonStatusSourceHistory1

- **Signature**: `argoCdServiceClearAddonStatusSourceHistory1(request: ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistory1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ClearAddonStatusSourceHistoryResponse, ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistory1Error>`
- **Wire**: `PATCH /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}/clear-operation-history`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1ClearAddonStatusSourceHistoryResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistory1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistory1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1ClearAddonStatusSourceHistoryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ClearAddonStatusSourceHistoryRequest` | `akuityArgocdV1ClearAddonStatusSourceHistoryRequestSchema` | `src/models/akuity-argocd-v1-clear-addon-status-source-history-request.ts` |
| `AkuityArgocdV1ClearAddonStatusSourceHistoryResponse` | `akuityArgocdV1ClearAddonStatusSourceHistoryResponseSchema` | `src/models/akuity-argocd-v1-clear-addon-status-source-history-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceCreateInstance

- **Signature**: `argoCdServiceCreateInstance(request: ArgoCdService.ArgoCdServiceCreateInstanceRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1CreateInstanceResponse, ArgoCdService.ArgoCdServiceCreateInstanceError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1CreateInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceCreateInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceCreateInstanceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1CreateInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1CreateInstanceRequest` | `akuityArgocdV1CreateInstanceRequestSchema` | `src/models/akuity-argocd-v1-create-instance-request.ts` |
| `AkuityArgocdV1CreateInstanceResponse` | `akuityArgocdV1CreateInstanceResponseSchema` | `src/models/akuity-argocd-v1-create-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceCreateInstanceAddonRepo

- **Signature**: `argoCdServiceCreateInstanceAddonRepo(request: ArgoCdService.ArgoCdServiceCreateInstanceAddonRepoRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1CreateInstanceAddonRepoResponse, ArgoCdService.ArgoCdServiceCreateInstanceAddonRepoError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1CreateInstanceAddonRepoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceCreateInstanceAddonRepoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceCreateInstanceAddonRepoRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1CreateInstanceAddonRepoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1CreateInstanceAddonRepoRequest` | `akuityArgocdV1CreateInstanceAddonRepoRequestSchema` | `src/models/akuity-argocd-v1-create-instance-addon-repo-request.ts` |
| `AkuityArgocdV1CreateInstanceAddonRepoResponse` | `akuityArgocdV1CreateInstanceAddonRepoResponseSchema` | `src/models/akuity-argocd-v1-create-instance-addon-repo-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceCreateInstanceAddonRepo1

- **Signature**: `argoCdServiceCreateInstanceAddonRepo1(request: ArgoCdService.ArgoCdServiceCreateInstanceAddonRepo1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1CreateInstanceAddonRepoResponse, ArgoCdService.ArgoCdServiceCreateInstanceAddonRepo1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1CreateInstanceAddonRepoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceCreateInstanceAddonRepo1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceCreateInstanceAddonRepo1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1CreateInstanceAddonRepoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1CreateInstanceAddonRepoRequest` | `akuityArgocdV1CreateInstanceAddonRepoRequestSchema` | `src/models/akuity-argocd-v1-create-instance-addon-repo-request.ts` |
| `AkuityArgocdV1CreateInstanceAddonRepoResponse` | `akuityArgocdV1CreateInstanceAddonRepoResponseSchema` | `src/models/akuity-argocd-v1-create-instance-addon-repo-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceCreateInstanceCluster

- **Signature**: `argoCdServiceCreateInstanceCluster(request: ArgoCdService.ArgoCdServiceCreateInstanceClusterRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1CreateInstanceClusterResponse, ArgoCdService.ArgoCdServiceCreateInstanceClusterError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1CreateInstanceClusterResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceCreateInstanceClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceCreateInstanceClusterRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1CreateInstanceClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1CreateInstanceClusterRequest` | `akuityArgocdV1CreateInstanceClusterRequestSchema` | `src/models/akuity-argocd-v1-create-instance-cluster-request.ts` |
| `AkuityArgocdV1CreateInstanceClusterResponse` | `akuityArgocdV1CreateInstanceClusterResponseSchema` | `src/models/akuity-argocd-v1-create-instance-cluster-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceCreateInstanceCluster1

- **Signature**: `argoCdServiceCreateInstanceCluster1(request: ArgoCdService.ArgoCdServiceCreateInstanceCluster1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1CreateInstanceClusterResponse, ArgoCdService.ArgoCdServiceCreateInstanceCluster1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1CreateInstanceClusterResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceCreateInstanceCluster1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceCreateInstanceCluster1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1CreateInstanceClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1CreateInstanceClusterRequest` | `akuityArgocdV1CreateInstanceClusterRequestSchema` | `src/models/akuity-argocd-v1-create-instance-cluster-request.ts` |
| `AkuityArgocdV1CreateInstanceClusterResponse` | `akuityArgocdV1CreateInstanceClusterResponseSchema` | `src/models/akuity-argocd-v1-create-instance-cluster-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceCreateInstanceRepo

- **Signature**: `argoCdServiceCreateInstanceRepo(request: ArgoCdService.ArgoCdServiceCreateInstanceRepoRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1CreateInstanceRepoResponse, ArgoCdService.ArgoCdServiceCreateInstanceRepoError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/repos`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1CreateInstanceRepoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceCreateInstanceRepoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceCreateInstanceRepoRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1CreateInstanceRepoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1CreateInstanceRepoRequest` | `akuityArgocdV1CreateInstanceRepoRequestSchema` | `src/models/akuity-argocd-v1-create-instance-repo-request.ts` |
| `AkuityArgocdV1CreateInstanceRepoResponse` | `akuityArgocdV1CreateInstanceRepoResponseSchema` | `src/models/akuity-argocd-v1-create-instance-repo-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceCreateInstance1

- **Signature**: `argoCdServiceCreateInstance1(request: ArgoCdService.ArgoCdServiceCreateInstance1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1CreateInstanceResponse, ArgoCdService.ArgoCdServiceCreateInstance1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1CreateInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceCreateInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceCreateInstance1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1CreateInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1CreateInstanceRequest` | `akuityArgocdV1CreateInstanceRequestSchema` | `src/models/akuity-argocd-v1-create-instance-request.ts` |
| `AkuityArgocdV1CreateInstanceResponse` | `akuityArgocdV1CreateInstanceResponseSchema` | `src/models/akuity-argocd-v1-create-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceCreateManagedSecret

- **Signature**: `argoCdServiceCreateManagedSecret(request: ArgoCdService.ArgoCdServiceCreateManagedSecretRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceCreateManagedSecretError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceCreateManagedSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceCreateManagedSecretRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1CreateManagedSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1CreateManagedSecretRequest` | `akuityArgocdV1CreateManagedSecretRequestSchema` | `src/models/akuity-argocd-v1-create-managed-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteAddonMarketplaceInstall

- **Signature**: `argoCdServiceDeleteAddonMarketplaceInstall(request: ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstallRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstallError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-marketplace-installs/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstallError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstallRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteAddonMarketplaceInstall1

- **Signature**: `argoCdServiceDeleteAddonMarketplaceInstall1(request: ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstall1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstall1Error>`
- **Wire**: `DELETE /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-marketplace-installs/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstall1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstall1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstance

- **Signature**: `argoCdServiceDeleteInstance(request: ArgoCdService.ArgoCdServiceDeleteInstanceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceAccount

- **Signature**: `argoCdServiceDeleteInstanceAccount(request: ArgoCdService.ArgoCdServiceDeleteInstanceAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAccountError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts/{name}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceAccountRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceAccount1

- **Signature**: `argoCdServiceDeleteInstanceAccount1(request: ArgoCdService.ArgoCdServiceDeleteInstanceAccount1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAccount1Error>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts/{name}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceAccount1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceAccount1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceAddon

- **Signature**: `argoCdServiceDeleteInstanceAddon(request: ArgoCdService.ArgoCdServiceDeleteInstanceAddonRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddonError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceAddonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceAddonRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `instanceName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceAddonRepo

- **Signature**: `argoCdServiceDeleteInstanceAddonRepo(request: ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepoRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepoError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepoRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceAddonRepo1

- **Signature**: `argoCdServiceDeleteInstanceAddonRepo1(request: ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepo1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepo1Error>`
- **Wire**: `DELETE /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepo1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepo1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceAddon1

- **Signature**: `argoCdServiceDeleteInstanceAddon1(request: ArgoCdService.ArgoCdServiceDeleteInstanceAddon1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddon1Error>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/argocd/instances/{instance_name}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceAddon1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceAddon1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceName` | `path` | `instance_name` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `instanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceAddon2

- **Signature**: `argoCdServiceDeleteInstanceAddon2(request: ArgoCdService.ArgoCdServiceDeleteInstanceAddon2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddon2Error>`
- **Wire**: `DELETE /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceAddon2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceAddon2Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `instanceName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceCluster

- **Signature**: `argoCdServiceDeleteInstanceCluster(request: ArgoCdService.ArgoCdServiceDeleteInstanceClusterRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceClusterError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceClusterRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstanceCluster1

- **Signature**: `argoCdServiceDeleteInstanceCluster1(request: ArgoCdService.ArgoCdServiceDeleteInstanceCluster1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceCluster1Error>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstanceCluster1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstanceCluster1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteInstance1

- **Signature**: `argoCdServiceDeleteInstance1(request: ArgoCdService.ArgoCdServiceDeleteInstance1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstance1Error>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteInstance1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceDeleteManagedSecret

- **Signature**: `argoCdServiceDeleteManagedSecret(request: ArgoCdService.ArgoCdServiceDeleteManagedSecretRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteManagedSecretError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets/{name}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceDeleteManagedSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceDeleteManagedSecretRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceExportInstance

- **Signature**: `argoCdServiceExportInstance(request: ArgoCdService.ArgoCdServiceExportInstanceRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ExportInstanceResponse, ArgoCdService.ArgoCdServiceExportInstanceError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}/export`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ExportInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceExportInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceExportInstanceRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1ExportInstanceResponse` | `akuityArgocdV1ExportInstanceResponseSchema` | `src/models/akuity-argocd-v1-export-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceExportInstance1

- **Signature**: `argoCdServiceExportInstance1(request: ArgoCdService.ArgoCdServiceExportInstance1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ExportInstanceResponse, ArgoCdService.ArgoCdServiceExportInstance1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/export`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ExportInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceExportInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceExportInstance1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1ExportInstanceResponse` | `akuityArgocdV1ExportInstanceResponseSchema` | `src/models/akuity-argocd-v1-export-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetAiAssistantUsageStats

- **Signature**: `argoCdServiceGetAiAssistantUsageStats(request: ArgoCdService.ArgoCdServiceGetAiAssistantUsageStatsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetAiAssistantUsageStatsResponse, ArgoCdService.ArgoCdServiceGetAiAssistantUsageStatsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/ai-assistant-usage-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1GetAiAssistantUsageStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetAiAssistantUsageStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetAiAssistantUsageStatsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1GetAiAssistantUsageStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetAiAssistantUsageStatsRequest` | `akuityArgocdV1GetAiAssistantUsageStatsRequestSchema` | `src/models/akuity-argocd-v1-get-ai-assistant-usage-stats-request.ts` |
| `AkuityArgocdV1GetAiAssistantUsageStatsResponse` | `akuityArgocdV1GetAiAssistantUsageStatsResponseSchema` | `src/models/akuity-argocd-v1-get-ai-assistant-usage-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetClusterApiServerCaData

- **Signature**: `argoCdServiceGetClusterApiServerCaData(request: ArgoCdService.ArgoCdServiceGetClusterApiServerCaDataRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetClusterApiServerCaDataResponse, ArgoCdService.ArgoCdServiceGetClusterApiServerCaDataError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/utils/cluster-ca-data`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetClusterApiServerCaDataResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetClusterApiServerCaDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetClusterApiServerCaDataRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterName` | `query` | — | `string` | no |
| `server` | `query` | — | `string` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetClusterApiServerCaDataResponse` | `akuityArgocdV1GetClusterApiServerCaDataResponseSchema` | `src/models/akuity-argocd-v1-get-cluster-api-server-ca-data-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetClusterApiServerCaData1

- **Signature**: `argoCdServiceGetClusterApiServerCaData1(request: ArgoCdService.ArgoCdServiceGetClusterApiServerCaData1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetClusterApiServerCaDataResponse, ArgoCdService.ArgoCdServiceGetClusterApiServerCaData1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/utils/cluster-ca-data`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetClusterApiServerCaDataResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetClusterApiServerCaData1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetClusterApiServerCaData1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterName` | `query` | — | `string` | no |
| `server` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetClusterApiServerCaDataResponse` | `akuityArgocdV1GetClusterApiServerCaDataResponseSchema` | `src/models/akuity-argocd-v1-get-cluster-api-server-ca-data-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstance

- **Signature**: `argoCdServiceGetInstance(request: ArgoCdService.ArgoCdServiceGetInstanceRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceResponse, ArgoCdService.ArgoCdServiceGetInstanceError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1GetInstanceResponse` | `akuityArgocdV1GetInstanceResponseSchema` | `src/models/akuity-argocd-v1-get-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceAddon

- **Signature**: `argoCdServiceGetInstanceAddon(request: ArgoCdService.ArgoCdServiceGetInstanceAddonRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceAddonResponse, ArgoCdService.ArgoCdServiceGetInstanceAddonError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceAddonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceAddonRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `instanceName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceAddonResponse` | `akuityArgocdV1GetInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-get-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceAddonRepo

- **Signature**: `argoCdServiceGetInstanceAddonRepo(request: ArgoCdService.ArgoCdServiceGetInstanceAddonRepoRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceAddonRepoResponse, ArgoCdService.ArgoCdServiceGetInstanceAddonRepoError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceAddonRepoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceAddonRepoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceAddonRepoRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceAddonRepoResponse` | `akuityArgocdV1GetInstanceAddonRepoResponseSchema` | `src/models/akuity-argocd-v1-get-instance-addon-repo-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceAddonRepo1

- **Signature**: `argoCdServiceGetInstanceAddonRepo1(request: ArgoCdService.ArgoCdServiceGetInstanceAddonRepo1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceAddonRepoResponse, ArgoCdService.ArgoCdServiceGetInstanceAddonRepo1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceAddonRepoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceAddonRepo1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceAddonRepo1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceAddonRepoResponse` | `akuityArgocdV1GetInstanceAddonRepoResponseSchema` | `src/models/akuity-argocd-v1-get-instance-addon-repo-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceAddon1

- **Signature**: `argoCdServiceGetInstanceAddon1(request: ArgoCdService.ArgoCdServiceGetInstanceAddon1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceAddonResponse, ArgoCdService.ArgoCdServiceGetInstanceAddon1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{instance_name}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceAddon1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceAddon1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceName` | `path` | `instance_name` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `instanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceAddonResponse` | `akuityArgocdV1GetInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-get-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceAddon2

- **Signature**: `argoCdServiceGetInstanceAddon2(request: ArgoCdService.ArgoCdServiceGetInstanceAddon2Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceAddonResponse, ArgoCdService.ArgoCdServiceGetInstanceAddon2Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceAddon2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceAddon2Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `instanceName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceAddonResponse` | `akuityArgocdV1GetInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-get-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceAppsetSecret

- **Signature**: `argoCdServiceGetInstanceAppsetSecret(request: ArgoCdService.ArgoCdServiceGetInstanceAppsetSecretRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceAppsetSecretResponse, ArgoCdService.ArgoCdServiceGetInstanceAppsetSecretError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}/appset/secret`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceAppsetSecretResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceAppsetSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceAppsetSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceAppsetSecretResponse` | `akuityArgocdV1GetInstanceAppsetSecretResponseSchema` | `src/models/akuity-argocd-v1-get-instance-appset-secret-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceAppsetSecret1

- **Signature**: `argoCdServiceGetInstanceAppsetSecret1(request: ArgoCdService.ArgoCdServiceGetInstanceAppsetSecret1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceAppsetSecretResponse, ArgoCdService.ArgoCdServiceGetInstanceAppsetSecret1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/appset/secret`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceAppsetSecretResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceAppsetSecret1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceAppsetSecret1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceAppsetSecretResponse` | `akuityArgocdV1GetInstanceAppsetSecretResponseSchema` | `src/models/akuity-argocd-v1-get-instance-appset-secret-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceCss

- **Signature**: `argoCdServiceGetInstanceCss(request: ArgoCdService.ArgoCdServiceGetInstanceCssRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceCssResponse, ArgoCdService.ArgoCdServiceGetInstanceCssError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}/css`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceCssResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceCssError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceCssRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceCssResponse` | `akuityArgocdV1GetInstanceCssResponseSchema` | `src/models/akuity-argocd-v1-get-instance-css-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceCss1

- **Signature**: `argoCdServiceGetInstanceCss1(request: ArgoCdService.ArgoCdServiceGetInstanceCss1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceCssResponse, ArgoCdService.ArgoCdServiceGetInstanceCss1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/css`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceCssResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceCss1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceCss1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceCssResponse` | `akuityArgocdV1GetInstanceCssResponseSchema` | `src/models/akuity-argocd-v1-get-instance-css-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceCluster

- **Signature**: `argoCdServiceGetInstanceCluster(request: ArgoCdService.ArgoCdServiceGetInstanceClusterRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceClusterResponse, ArgoCdService.ArgoCdServiceGetInstanceClusterError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceClusterResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceClusterRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1GetInstanceClusterResponse` | `akuityArgocdV1GetInstanceClusterResponseSchema` | `src/models/akuity-argocd-v1-get-instance-cluster-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceClusterCommand

- **Signature**: `argoCdServiceGetInstanceClusterCommand(request: ArgoCdService.ArgoCdServiceGetInstanceClusterCommandRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceClusterCommandResponse, ArgoCdService.ArgoCdServiceGetInstanceClusterCommandError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}/command`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceClusterCommandResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceClusterCommandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceClusterCommandRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `locationOrigin` | `query` | — | `string` | no |
| `offline` | `query` | — | `boolean` | no |
| `type` | `query` | — | `string` | no |
| `skipNamespace` | `query` | — | `boolean` | no |
| `commandFor` | `query` | — | `AkuityArgocdV1ClusterCommandFor` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ClusterCommandFor` | `akuityArgocdV1ClusterCommandForSchema` | `src/models/akuity-argocd-v1-cluster-command-for.ts` |
| `AkuityArgocdV1GetInstanceClusterCommandResponse` | `akuityArgocdV1GetInstanceClusterCommandResponseSchema` | `src/models/akuity-argocd-v1-get-instance-cluster-command-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceClusterCommand1

- **Signature**: `argoCdServiceGetInstanceClusterCommand1(request: ArgoCdService.ArgoCdServiceGetInstanceClusterCommand1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceClusterCommandResponse, ArgoCdService.ArgoCdServiceGetInstanceClusterCommand1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}/command`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceClusterCommandResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceClusterCommand1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceClusterCommand1Request` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `locationOrigin` | `query` | — | `string` | no |
| `offline` | `query` | — | `boolean` | no |
| `type` | `query` | — | `string` | no |
| `skipNamespace` | `query` | — | `boolean` | no |
| `commandFor` | `query` | — | `AkuityArgocdV1ClusterCommandFor` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ClusterCommandFor` | `akuityArgocdV1ClusterCommandForSchema` | `src/models/akuity-argocd-v1-cluster-command-for.ts` |
| `AkuityArgocdV1GetInstanceClusterCommandResponse` | `akuityArgocdV1GetInstanceClusterCommandResponseSchema` | `src/models/akuity-argocd-v1-get-instance-cluster-command-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceClusterInfo

- **Signature**: `argoCdServiceGetInstanceClusterInfo(request: ArgoCdService.ArgoCdServiceGetInstanceClusterInfoRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceClusterInfoResponse, ArgoCdService.ArgoCdServiceGetInstanceClusterInfoError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}/info`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceClusterInfoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceClusterInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceClusterInfoRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1GetInstanceClusterInfoResponse` | `akuityArgocdV1GetInstanceClusterInfoResponseSchema` | `src/models/akuity-argocd-v1-get-instance-cluster-info-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceClusterInfo1

- **Signature**: `argoCdServiceGetInstanceClusterInfo1(request: ArgoCdService.ArgoCdServiceGetInstanceClusterInfo1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceClusterInfoResponse, ArgoCdService.ArgoCdServiceGetInstanceClusterInfo1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}/info`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceClusterInfoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceClusterInfo1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceClusterInfo1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1GetInstanceClusterInfoResponse` | `akuityArgocdV1GetInstanceClusterInfoResponseSchema` | `src/models/akuity-argocd-v1-get-instance-cluster-info-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceClusterManifests

- **Signature**: `argoCdServiceGetInstanceClusterManifests(request: ArgoCdService.ArgoCdServiceGetInstanceClusterManifestsRequest, options?: RequestOptions): ApiPromise<string, ArgoCdService.ArgoCdServiceGetInstanceClusterManifestsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}/manifests`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceClusterManifestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceClusterManifestsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `offlineInstallation` | `query` | — | `boolean` | no |
| `skipNamespace` | `query` | — | `boolean` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceClusterManifests1

- **Signature**: `argoCdServiceGetInstanceClusterManifests1(request: ArgoCdService.ArgoCdServiceGetInstanceClusterManifests1Request, options?: RequestOptions): ApiPromise<string, ArgoCdService.ArgoCdServiceGetInstanceClusterManifests1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}/manifests`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceClusterManifests1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceClusterManifests1Request` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `offlineInstallation` | `query` | — | `boolean` | no |
| `skipNamespace` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceCluster1

- **Signature**: `argoCdServiceGetInstanceCluster1(request: ArgoCdService.ArgoCdServiceGetInstanceCluster1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceClusterResponse, ArgoCdService.ArgoCdServiceGetInstanceCluster1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceClusterResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceCluster1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceCluster1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1GetInstanceClusterResponse` | `akuityArgocdV1GetInstanceClusterResponseSchema` | `src/models/akuity-argocd-v1-get-instance-cluster-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceConfigManagementPlugins

- **Signature**: `argoCdServiceGetInstanceConfigManagementPlugins(request: ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPluginsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceConfigManagementPluginsResponse, ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPluginsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}/config-management-plugins`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceConfigManagementPluginsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPluginsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPluginsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceConfigManagementPluginsResponse` | `akuityArgocdV1GetInstanceConfigManagementPluginsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-config-management-plugins-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceConfigManagementPlugins1

- **Signature**: `argoCdServiceGetInstanceConfigManagementPlugins1(request: ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPlugins1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceConfigManagementPluginsResponse, ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPlugins1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/config-management-plugins`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceConfigManagementPluginsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPlugins1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPlugins1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceConfigManagementPluginsResponse` | `akuityArgocdV1GetInstanceConfigManagementPluginsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-config-management-plugins-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceImageUpdaterSettings

- **Signature**: `argoCdServiceGetInstanceImageUpdaterSettings(request: ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettingsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse, ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettingsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}/image-updater`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettingsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse` | `akuityArgocdV1GetInstanceImageUpdaterSettingsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-image-updater-settings-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceImageUpdaterSettings1

- **Signature**: `argoCdServiceGetInstanceImageUpdaterSettings1(request: ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettings1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse, ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettings1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/image-updater`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettings1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettings1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse` | `akuityArgocdV1GetInstanceImageUpdaterSettingsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-image-updater-settings-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceNotificationCatalog

- **Signature**: `argoCdServiceGetInstanceNotificationCatalog(request: ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalogRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceNotificationCatalogResponse, ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalogError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}/notifications/catalog`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceNotificationCatalogResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalogRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceNotificationCatalogResponse` | `akuityArgocdV1GetInstanceNotificationCatalogResponseSchema` | `src/models/akuity-argocd-v1-get-instance-notification-catalog-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceNotificationCatalog1

- **Signature**: `argoCdServiceGetInstanceNotificationCatalog1(request: ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalog1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceNotificationCatalogResponse, ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalog1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/notifications/catalog`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceNotificationCatalogResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalog1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalog1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceNotificationCatalogResponse` | `akuityArgocdV1GetInstanceNotificationCatalogResponseSchema` | `src/models/akuity-argocd-v1-get-instance-notification-catalog-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceNotificationSettings

- **Signature**: `argoCdServiceGetInstanceNotificationSettings(request: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettingsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceNotificationSettingsResponse, ArgoCdService.ArgoCdServiceGetInstanceNotificationSettingsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}/notifications`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceNotificationSettingsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceNotificationSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceNotificationSettingsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceNotificationSettingsResponse` | `akuityArgocdV1GetInstanceNotificationSettingsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-notification-settings-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceNotificationSettings1

- **Signature**: `argoCdServiceGetInstanceNotificationSettings1(request: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceNotificationSettingsResponse, ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/notifications`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceNotificationSettingsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceNotificationSettingsResponse` | `akuityArgocdV1GetInstanceNotificationSettingsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-notification-settings-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceNotificationSettings2

- **Signature**: `argoCdServiceGetInstanceNotificationSettings2(request: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings2Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceNotificationSettingsResponse, ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings2Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/{id}/notifications`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceNotificationSettingsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceNotificationSettingsResponse` | `akuityArgocdV1GetInstanceNotificationSettingsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-notification-settings-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceResourceCustomizations

- **Signature**: `argoCdServiceGetInstanceResourceCustomizations(request: ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizationsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceResourceCustomizationsResponse, ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizationsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{id}/resource-customizations`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceResourceCustomizationsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceResourceCustomizationsResponse` | `akuityArgocdV1GetInstanceResourceCustomizationsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-resource-customizations-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstanceResourceCustomizations1

- **Signature**: `argoCdServiceGetInstanceResourceCustomizations1(request: ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizations1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceResourceCustomizationsResponse, ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizations1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/resource-customizations`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceResourceCustomizationsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizations1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizations1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetInstanceResourceCustomizationsResponse` | `akuityArgocdV1GetInstanceResourceCustomizationsResponseSchema` | `src/models/akuity-argocd-v1-get-instance-resource-customizations-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstance1

- **Signature**: `argoCdServiceGetInstance1(request: ArgoCdService.ArgoCdServiceGetInstance1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceResponse, ArgoCdService.ArgoCdServiceGetInstance1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstance1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1GetInstanceResponse` | `akuityArgocdV1GetInstanceResponseSchema` | `src/models/akuity-argocd-v1-get-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetInstance2

- **Signature**: `argoCdServiceGetInstance2(request: ArgoCdService.ArgoCdServiceGetInstance2Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetInstanceResponse, ArgoCdService.ArgoCdServiceGetInstance2Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1GetInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetInstance2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetInstance2Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `idType` | `query` | — | `AkuityTypesIdV1Type` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityArgocdV1GetInstanceResponse` | `akuityArgocdV1GetInstanceResponseSchema` | `src/models/akuity-argocd-v1-get-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetSyncOperationsEvents

- **Signature**: `argoCdServiceGetSyncOperationsEvents(request: ArgoCdService.ArgoCdServiceGetSyncOperationsEventsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetSyncOperationsEventsResponse, ArgoCdService.ArgoCdServiceGetSyncOperationsEventsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/sync-operations-events`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1GetSyncOperationsEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetSyncOperationsEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetSyncOperationsEventsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1GetSyncOperationsEventsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetSyncOperationsEventsRequest` | `akuityArgocdV1GetSyncOperationsEventsRequestSchema` | `src/models/akuity-argocd-v1-get-sync-operations-events-request.ts` |
| `AkuityArgocdV1GetSyncOperationsEventsResponse` | `akuityArgocdV1GetSyncOperationsEventsResponseSchema` | `src/models/akuity-argocd-v1-get-sync-operations-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetSyncOperationsEvents1

- **Signature**: `argoCdServiceGetSyncOperationsEvents1(request: ArgoCdService.ArgoCdServiceGetSyncOperationsEvents1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetSyncOperationsEventsResponse, ArgoCdService.ArgoCdServiceGetSyncOperationsEvents1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/sync-operations-events`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1GetSyncOperationsEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetSyncOperationsEvents1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetSyncOperationsEvents1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1GetSyncOperationsEventsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetSyncOperationsEventsRequest` | `akuityArgocdV1GetSyncOperationsEventsRequestSchema` | `src/models/akuity-argocd-v1-get-sync-operations-events-request.ts` |
| `AkuityArgocdV1GetSyncOperationsEventsResponse` | `akuityArgocdV1GetSyncOperationsEventsResponseSchema` | `src/models/akuity-argocd-v1-get-sync-operations-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetSyncOperationsStats

- **Signature**: `argoCdServiceGetSyncOperationsStats(request: ArgoCdService.ArgoCdServiceGetSyncOperationsStatsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetSyncOperationsStatsResponse, ArgoCdService.ArgoCdServiceGetSyncOperationsStatsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/sync-operations-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1GetSyncOperationsStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetSyncOperationsStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetSyncOperationsStatsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1GetSyncOperationsStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetSyncOperationsStatsRequest` | `akuityArgocdV1GetSyncOperationsStatsRequestSchema` | `src/models/akuity-argocd-v1-get-sync-operations-stats-request.ts` |
| `AkuityArgocdV1GetSyncOperationsStatsResponse` | `akuityArgocdV1GetSyncOperationsStatsResponseSchema` | `src/models/akuity-argocd-v1-get-sync-operations-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceGetSyncOperationsStats1

- **Signature**: `argoCdServiceGetSyncOperationsStats1(request: ArgoCdService.ArgoCdServiceGetSyncOperationsStats1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1GetSyncOperationsStatsResponse, ArgoCdService.ArgoCdServiceGetSyncOperationsStats1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/sync-operations-stats`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1GetSyncOperationsStatsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceGetSyncOperationsStats1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceGetSyncOperationsStats1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1GetSyncOperationsStatsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1GetSyncOperationsStatsRequest` | `akuityArgocdV1GetSyncOperationsStatsRequestSchema` | `src/models/akuity-argocd-v1-get-sync-operations-stats-request.ts` |
| `AkuityArgocdV1GetSyncOperationsStatsResponse` | `akuityArgocdV1GetSyncOperationsStatsResponseSchema` | `src/models/akuity-argocd-v1-get-sync-operations-stats-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListAddonMarketplaceInstalls

- **Signature**: `argoCdServiceListAddonMarketplaceInstalls(request: ArgoCdService.ArgoCdServiceListAddonMarketplaceInstallsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListAddonMarketplaceInstallsResponse, ArgoCdService.ArgoCdServiceListAddonMarketplaceInstallsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/list-addon-marketplace-installs`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1ListAddonMarketplaceInstallsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListAddonMarketplaceInstallsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListAddonMarketplaceInstallsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1ListAddonMarketplaceInstallsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListAddonMarketplaceInstallsRequest` | `akuityArgocdV1ListAddonMarketplaceInstallsRequestSchema` | `src/models/akuity-argocd-v1-list-addon-marketplace-installs-request.ts` |
| `AkuityArgocdV1ListAddonMarketplaceInstallsResponse` | `akuityArgocdV1ListAddonMarketplaceInstallsResponseSchema` | `src/models/akuity-argocd-v1-list-addon-marketplace-installs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListAddonMarketplaceInstalls1

- **Signature**: `argoCdServiceListAddonMarketplaceInstalls1(request: ArgoCdService.ArgoCdServiceListAddonMarketplaceInstalls1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListAddonMarketplaceInstallsResponse, ArgoCdService.ArgoCdServiceListAddonMarketplaceInstalls1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/list-addon-marketplace-installs`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1ListAddonMarketplaceInstallsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListAddonMarketplaceInstalls1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListAddonMarketplaceInstalls1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1ListAddonMarketplaceInstallsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListAddonMarketplaceInstallsRequest` | `akuityArgocdV1ListAddonMarketplaceInstallsRequestSchema` | `src/models/akuity-argocd-v1-list-addon-marketplace-installs-request.ts` |
| `AkuityArgocdV1ListAddonMarketplaceInstallsResponse` | `akuityArgocdV1ListAddonMarketplaceInstallsResponseSchema` | `src/models/akuity-argocd-v1-list-addon-marketplace-installs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceAccounts

- **Signature**: `argoCdServiceListInstanceAccounts(request: ArgoCdService.ArgoCdServiceListInstanceAccountsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceAccountsResponse, ArgoCdService.ArgoCdServiceListInstanceAccountsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceAccountsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceAccountsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceAccountsResponse` | `akuityArgocdV1ListInstanceAccountsResponseSchema` | `src/models/akuity-argocd-v1-list-instance-accounts-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceAccounts1

- **Signature**: `argoCdServiceListInstanceAccounts1(request: ArgoCdService.ArgoCdServiceListInstanceAccounts1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceAccountsResponse, ArgoCdService.ArgoCdServiceListInstanceAccounts1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceAccountsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceAccounts1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceAccounts1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceAccountsResponse` | `akuityArgocdV1ListInstanceAccountsResponseSchema` | `src/models/akuity-argocd-v1-list-instance-accounts-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceAddonErrors

- **Signature**: `argoCdServiceListInstanceAddonErrors(request: ArgoCdService.ArgoCdServiceListInstanceAddonErrorsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceAddonErrorsResponse, ArgoCdService.ArgoCdServiceListInstanceAddonErrorsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-errors/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceAddonErrorsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceAddonErrorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceAddonErrorsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceAddonErrorsResponse` | `akuityArgocdV1ListInstanceAddonErrorsResponseSchema` | `src/models/akuity-argocd-v1-list-instance-addon-errors-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceAddonErrors1

- **Signature**: `argoCdServiceListInstanceAddonErrors1(request: ArgoCdService.ArgoCdServiceListInstanceAddonErrors1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceAddonErrorsResponse, ArgoCdService.ArgoCdServiceListInstanceAddonErrors1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-errors/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceAddonErrorsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceAddonErrors1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceAddonErrors1Request` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceAddonErrorsResponse` | `akuityArgocdV1ListInstanceAddonErrorsResponseSchema` | `src/models/akuity-argocd-v1-list-instance-addon-errors-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceAddonRepos

- **Signature**: `argoCdServiceListInstanceAddonRepos(request: ArgoCdService.ArgoCdServiceListInstanceAddonReposRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceAddonReposResponse, ArgoCdService.ArgoCdServiceListInstanceAddonReposError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceAddonReposResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceAddonReposError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceAddonReposRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceAddonReposResponse` | `akuityArgocdV1ListInstanceAddonReposResponseSchema` | `src/models/akuity-argocd-v1-list-instance-addon-repos-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceAddonRepos1

- **Signature**: `argoCdServiceListInstanceAddonRepos1(request: ArgoCdService.ArgoCdServiceListInstanceAddonRepos1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceAddonReposResponse, ArgoCdService.ArgoCdServiceListInstanceAddonRepos1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceAddonReposResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceAddonRepos1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceAddonRepos1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceAddonReposResponse` | `akuityArgocdV1ListInstanceAddonReposResponseSchema` | `src/models/akuity-argocd-v1-list-instance-addon-repos-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceAddons

- **Signature**: `argoCdServiceListInstanceAddons(request: ArgoCdService.ArgoCdServiceListInstanceAddonsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceAddonsResponse, ArgoCdService.ArgoCdServiceListInstanceAddonsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceAddonsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceAddonsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceAddonsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceAddonsResponse` | `akuityArgocdV1ListInstanceAddonsResponseSchema` | `src/models/akuity-argocd-v1-list-instance-addons-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceAddons1

- **Signature**: `argoCdServiceListInstanceAddons1(request: ArgoCdService.ArgoCdServiceListInstanceAddons1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceAddonsResponse, ArgoCdService.ArgoCdServiceListInstanceAddons1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceAddonsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceAddons1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceAddons1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceAddonsResponse` | `akuityArgocdV1ListInstanceAddonsResponseSchema` | `src/models/akuity-argocd-v1-list-instance-addons-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceClusters

- **Signature**: `argoCdServiceListInstanceClusters(request: ArgoCdService.ArgoCdServiceListInstanceClustersRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceClustersResponse, ArgoCdService.ArgoCdServiceListInstanceClustersError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceClustersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceClustersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceClustersResponse` | `akuityArgocdV1ListInstanceClustersResponseSchema` | `src/models/akuity-argocd-v1-list-instance-clusters-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceClusters1

- **Signature**: `argoCdServiceListInstanceClusters1(request: ArgoCdService.ArgoCdServiceListInstanceClusters1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceClustersResponse, ArgoCdService.ArgoCdServiceListInstanceClusters1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceClustersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceClusters1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceClusters1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceClustersResponse` | `akuityArgocdV1ListInstanceClustersResponseSchema` | `src/models/akuity-argocd-v1-list-instance-clusters-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceManagedSecrets

- **Signature**: `argoCdServiceListInstanceManagedSecrets(request: ArgoCdService.ArgoCdServiceListInstanceManagedSecretsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceManagedSecretsResponse, ArgoCdService.ArgoCdServiceListInstanceManagedSecretsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceManagedSecretsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceManagedSecretsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceManagedSecretsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceManagedSecretsResponse` | `akuityArgocdV1ListInstanceManagedSecretsResponseSchema` | `src/models/akuity-argocd-v1-list-instance-managed-secrets-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceRepos

- **Signature**: `argoCdServiceListInstanceRepos(request: ArgoCdService.ArgoCdServiceListInstanceReposRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceReposResponse, ArgoCdService.ArgoCdServiceListInstanceReposError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/repos`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceReposResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceReposError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstanceReposRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceReposResponse` | `akuityArgocdV1ListInstanceReposResponseSchema` | `src/models/akuity-argocd-v1-list-instance-repos-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstanceVersions

- **Signature**: `argoCdServiceListInstanceVersions(options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstanceVersionsResponse, ArgoCdService.ArgoCdServiceListInstanceVersionsError>`
- **Wire**: `GET /api/v1/argocd/versions`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstanceVersionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstanceVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstanceVersionsResponse` | `akuityArgocdV1ListInstanceVersionsResponseSchema` | `src/models/akuity-argocd-v1-list-instance-versions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstances

- **Signature**: `argoCdServiceListInstances(request: ArgoCdService.ArgoCdServiceListInstancesRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstancesResponse, ArgoCdService.ArgoCdServiceListInstancesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/argocd/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstancesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstancesResponse` | `akuityArgocdV1ListInstancesResponseSchema` | `src/models/akuity-argocd-v1-list-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstances1

- **Signature**: `argoCdServiceListInstances1(request: ArgoCdService.ArgoCdServiceListInstances1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstancesResponse, ArgoCdService.ArgoCdServiceListInstances1Error>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstances1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstances1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstancesResponse` | `akuityArgocdV1ListInstancesResponseSchema` | `src/models/akuity-argocd-v1-list-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceListInstances2

- **Signature**: `argoCdServiceListInstances2(request: ArgoCdService.ArgoCdServiceListInstances2Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1ListInstancesResponse, ArgoCdService.ArgoCdServiceListInstances2Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1ListInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceListInstances2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceListInstances2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1ListInstancesResponse` | `akuityArgocdV1ListInstancesResponseSchema` | `src/models/akuity-argocd-v1-list-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstance

- **Signature**: `argoCdServicePatchInstance(request: ArgoCdService.ArgoCdServicePatchInstanceRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1PatchInstanceResponse, ArgoCdService.ArgoCdServicePatchInstanceError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1PatchInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceResponse` | `akuityArgocdV1PatchInstanceResponseSchema` | `src/models/akuity-argocd-v1-patch-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceAddon

- **Signature**: `argoCdServicePatchInstanceAddon(request: ArgoCdService.ArgoCdServicePatchInstanceAddonRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1PatchInstanceAddonResponse, ArgoCdService.ArgoCdServicePatchInstanceAddonError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1PatchInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceAddonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceAddonRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceAddonResponse` | `akuityArgocdV1PatchInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-patch-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceAddon1

- **Signature**: `argoCdServicePatchInstanceAddon1(request: ArgoCdService.ArgoCdServicePatchInstanceAddon1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1PatchInstanceAddonResponse, ArgoCdService.ArgoCdServicePatchInstanceAddon1Error>`
- **Wire**: `PATCH /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1PatchInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceAddon1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceAddon1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceAddonResponse` | `akuityArgocdV1PatchInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-patch-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceAppsetSecret

- **Signature**: `argoCdServicePatchInstanceAppsetSecret(request: ArgoCdService.ArgoCdServicePatchInstanceAppsetSecretRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceAppsetSecretError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/argocd/instances/{id}/appset/secret`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceAppsetSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceAppsetSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchInstanceAppsetSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceAppsetSecretRequest` | `akuityArgocdV1PatchInstanceAppsetSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-instance-appset-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceAppsetSecret1

- **Signature**: `argoCdServicePatchInstanceAppsetSecret1(request: ArgoCdService.ArgoCdServicePatchInstanceAppsetSecret1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceAppsetSecret1Error>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/appset/secret`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceAppsetSecret1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceAppsetSecret1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchInstanceAppsetSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceAppsetSecretRequest` | `akuityArgocdV1PatchInstanceAppsetSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-instance-appset-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceImageUpdaterSecret

- **Signature**: `argoCdServicePatchInstanceImageUpdaterSecret(request: ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecretRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecretError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/argocd/instances/{id}/image-updater/secret`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest` | `akuityArgocdV1PatchInstanceImageUpdaterSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-instance-image-updater-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceImageUpdaterSecret1

- **Signature**: `argoCdServicePatchInstanceImageUpdaterSecret1(request: ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecret1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecret1Error>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/image-updater/secret`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecret1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecret1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest` | `akuityArgocdV1PatchInstanceImageUpdaterSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-instance-image-updater-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceNotificationSecret

- **Signature**: `argoCdServicePatchInstanceNotificationSecret(request: ArgoCdService.ArgoCdServicePatchInstanceNotificationSecretRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceNotificationSecretError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/argocd/instances/{id}/notifications/secret`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceNotificationSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceNotificationSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchInstanceNotificationSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceNotificationSecretRequest` | `akuityArgocdV1PatchInstanceNotificationSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-instance-notification-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceNotificationSecret1

- **Signature**: `argoCdServicePatchInstanceNotificationSecret1(request: ArgoCdService.ArgoCdServicePatchInstanceNotificationSecret1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceNotificationSecret1Error>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/notifications/secret`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceNotificationSecret1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceNotificationSecret1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchInstanceNotificationSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceNotificationSecretRequest` | `akuityArgocdV1PatchInstanceNotificationSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-instance-notification-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceSecret

- **Signature**: `argoCdServicePatchInstanceSecret(request: ArgoCdService.ArgoCdServicePatchInstanceSecretRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceSecretError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/argocd/instances/{id}/secret`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchInstanceSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceSecretRequest` | `akuityArgocdV1PatchInstanceSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-instance-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstanceSecret1

- **Signature**: `argoCdServicePatchInstanceSecret1(request: ArgoCdService.ArgoCdServicePatchInstanceSecret1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceSecret1Error>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/secret`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstanceSecret1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstanceSecret1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchInstanceSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceSecretRequest` | `akuityArgocdV1PatchInstanceSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-instance-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstance1

- **Signature**: `argoCdServicePatchInstance1(request: ArgoCdService.ArgoCdServicePatchInstance1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1PatchInstanceResponse, ArgoCdService.ArgoCdServicePatchInstance1Error>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1PatchInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstance1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceResponse` | `akuityArgocdV1PatchInstanceResponseSchema` | `src/models/akuity-argocd-v1-patch-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchInstance2

- **Signature**: `argoCdServicePatchInstance2(request: ArgoCdService.ArgoCdServicePatchInstance2Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1PatchInstanceResponse, ArgoCdService.ArgoCdServicePatchInstance2Error>`
- **Wire**: `PATCH /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1PatchInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchInstance2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchInstance2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchInstanceResponse` | `akuityArgocdV1PatchInstanceResponseSchema` | `src/models/akuity-argocd-v1-patch-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServicePatchManagedSecret

- **Signature**: `argoCdServicePatchManagedSecret(request: ArgoCdService.ArgoCdServicePatchManagedSecretRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchManagedSecretError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets/{name}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServicePatchManagedSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServicePatchManagedSecretRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1PatchManagedSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1PatchManagedSecretRequest` | `akuityArgocdV1PatchManagedSecretRequestSchema` | `src/models/akuity-argocd-v1-patch-managed-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRefreshInstanceAddon

- **Signature**: `argoCdServiceRefreshInstanceAddon(request: ArgoCdService.ArgoCdServiceRefreshInstanceAddonRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1RefreshInstanceAddonResponse, ArgoCdService.ArgoCdServiceRefreshInstanceAddonError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}/refresh`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RefreshInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRefreshInstanceAddonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRefreshInstanceAddonRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RefreshInstanceAddonRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RefreshInstanceAddonRequest` | `akuityArgocdV1RefreshInstanceAddonRequestSchema` | `src/models/akuity-argocd-v1-refresh-instance-addon-request.ts` |
| `AkuityArgocdV1RefreshInstanceAddonResponse` | `akuityArgocdV1RefreshInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-refresh-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRefreshInstanceAddonRepo

- **Signature**: `argoCdServiceRefreshInstanceAddonRepo(request: ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepoRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1RefreshInstanceAddonRepoResponse, ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepoError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos/{id}/refresh`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RefreshInstanceAddonRepoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepoRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RefreshInstanceAddonRepoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RefreshInstanceAddonRepoRequest` | `akuityArgocdV1RefreshInstanceAddonRepoRequestSchema` | `src/models/akuity-argocd-v1-refresh-instance-addon-repo-request.ts` |
| `AkuityArgocdV1RefreshInstanceAddonRepoResponse` | `akuityArgocdV1RefreshInstanceAddonRepoResponseSchema` | `src/models/akuity-argocd-v1-refresh-instance-addon-repo-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRefreshInstanceAddonRepo1

- **Signature**: `argoCdServiceRefreshInstanceAddonRepo1(request: ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepo1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1RefreshInstanceAddonRepoResponse, ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepo1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos/{id}/refresh`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RefreshInstanceAddonRepoResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepo1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepo1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RefreshInstanceAddonRepoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RefreshInstanceAddonRepoRequest` | `akuityArgocdV1RefreshInstanceAddonRepoRequestSchema` | `src/models/akuity-argocd-v1-refresh-instance-addon-repo-request.ts` |
| `AkuityArgocdV1RefreshInstanceAddonRepoResponse` | `akuityArgocdV1RefreshInstanceAddonRepoResponseSchema` | `src/models/akuity-argocd-v1-refresh-instance-addon-repo-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRefreshInstanceAddon1

- **Signature**: `argoCdServiceRefreshInstanceAddon1(request: ArgoCdService.ArgoCdServiceRefreshInstanceAddon1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1RefreshInstanceAddonResponse, ArgoCdService.ArgoCdServiceRefreshInstanceAddon1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}/refresh`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RefreshInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRefreshInstanceAddon1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRefreshInstanceAddon1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RefreshInstanceAddonRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RefreshInstanceAddonRequest` | `akuityArgocdV1RefreshInstanceAddonRequestSchema` | `src/models/akuity-argocd-v1-refresh-instance-addon-request.ts` |
| `AkuityArgocdV1RefreshInstanceAddonResponse` | `akuityArgocdV1RefreshInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-refresh-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRegenerateInstanceAccountPassword

- **Signature**: `argoCdServiceRegenerateInstanceAccountPassword(request: ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPasswordRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1RegenerateInstanceAccountPasswordResponse, ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPasswordError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts/{name}/regenerate-password`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RegenerateInstanceAccountPasswordResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPasswordRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RegenerateInstanceAccountPasswordRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RegenerateInstanceAccountPasswordRequest` | `akuityArgocdV1RegenerateInstanceAccountPasswordRequestSchema` | `src/models/akuity-argocd-v1-regenerate-instance-account-password-request.ts` |
| `AkuityArgocdV1RegenerateInstanceAccountPasswordResponse` | `akuityArgocdV1RegenerateInstanceAccountPasswordResponseSchema` | `src/models/akuity-argocd-v1-regenerate-instance-account-password-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRegenerateInstanceAccountPassword1

- **Signature**: `argoCdServiceRegenerateInstanceAccountPassword1(request: ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPassword1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1RegenerateInstanceAccountPasswordResponse, ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPassword1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts/{name}/regenerate-password`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RegenerateInstanceAccountPasswordResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPassword1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPassword1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RegenerateInstanceAccountPasswordRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RegenerateInstanceAccountPasswordRequest` | `akuityArgocdV1RegenerateInstanceAccountPasswordRequestSchema` | `src/models/akuity-argocd-v1-regenerate-instance-account-password-request.ts` |
| `AkuityArgocdV1RegenerateInstanceAccountPasswordResponse` | `akuityArgocdV1RegenerateInstanceAccountPasswordResponseSchema` | `src/models/akuity-argocd-v1-regenerate-instance-account-password-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRegenerateManifests

- **Signature**: `argoCdServiceRegenerateManifests(request: ArgoCdService.ArgoCdServiceRegenerateManifestsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1RegenerateManifestsResponse, ArgoCdService.ArgoCdServiceRegenerateManifestsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/regenerate-manifests`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RegenerateManifestsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRegenerateManifestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRegenerateManifestsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RegenerateManifestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RegenerateManifestsRequest` | `akuityArgocdV1RegenerateManifestsRequestSchema` | `src/models/akuity-argocd-v1-regenerate-manifests-request.ts` |
| `AkuityArgocdV1RegenerateManifestsResponse` | `akuityArgocdV1RegenerateManifestsResponseSchema` | `src/models/akuity-argocd-v1-regenerate-manifests-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRegenerateManifests1

- **Signature**: `argoCdServiceRegenerateManifests1(request: ArgoCdService.ArgoCdServiceRegenerateManifests1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1RegenerateManifestsResponse, ArgoCdService.ArgoCdServiceRegenerateManifests1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/regenerate-manifests`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RegenerateManifestsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRegenerateManifests1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRegenerateManifests1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RegenerateManifestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RegenerateManifestsRequest` | `akuityArgocdV1RegenerateManifestsRequestSchema` | `src/models/akuity-argocd-v1-regenerate-manifests-request.ts` |
| `AkuityArgocdV1RegenerateManifestsResponse` | `akuityArgocdV1RegenerateManifestsResponseSchema` | `src/models/akuity-argocd-v1-regenerate-manifests-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRotateInstanceClusterCredentials

- **Signature**: `argoCdServiceRotateInstanceClusterCredentials(request: ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentialsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1RotateInstanceClusterCredentialsResponse, ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentialsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/rotate-credentials`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RotateInstanceClusterCredentialsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentialsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RotateInstanceClusterCredentialsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RotateInstanceClusterCredentialsRequest` | `akuityArgocdV1RotateInstanceClusterCredentialsRequestSchema` | `src/models/akuity-argocd-v1-rotate-instance-cluster-credentials-request.ts` |
| `AkuityArgocdV1RotateInstanceClusterCredentialsResponse` | `akuityArgocdV1RotateInstanceClusterCredentialsResponseSchema` | `src/models/akuity-argocd-v1-rotate-instance-cluster-credentials-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceRotateInstanceClusterCredentials1

- **Signature**: `argoCdServiceRotateInstanceClusterCredentials1(request: ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentials1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1RotateInstanceClusterCredentialsResponse, ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentials1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/rotate-credentials`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1RotateInstanceClusterCredentialsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentials1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentials1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1RotateInstanceClusterCredentialsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1RotateInstanceClusterCredentialsRequest` | `akuityArgocdV1RotateInstanceClusterCredentialsRequestSchema` | `src/models/akuity-argocd-v1-rotate-instance-cluster-credentials-request.ts` |
| `AkuityArgocdV1RotateInstanceClusterCredentialsResponse` | `akuityArgocdV1RotateInstanceClusterCredentialsResponseSchema` | `src/models/akuity-argocd-v1-rotate-instance-cluster-credentials-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceSetClusterMaintenanceMode

- **Signature**: `argoCdServiceSetClusterMaintenanceMode(request: ArgoCdService.ArgoCdServiceSetClusterMaintenanceModeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceSetClusterMaintenanceModeError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/set-maintenance-mode`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceSetClusterMaintenanceModeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceSetClusterMaintenanceModeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1SetClusterMaintenanceModeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1SetClusterMaintenanceModeRequest` | `akuityArgocdV1SetClusterMaintenanceModeRequestSchema` | `src/models/akuity-argocd-v1-set-cluster-maintenance-mode-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceSetClusterMaintenanceMode1

- **Signature**: `argoCdServiceSetClusterMaintenanceMode1(request: ArgoCdService.ArgoCdServiceSetClusterMaintenanceMode1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceSetClusterMaintenanceMode1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/set-maintenance-mode`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceSetClusterMaintenanceMode1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceSetClusterMaintenanceMode1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1SetClusterMaintenanceModeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1SetClusterMaintenanceModeRequest` | `akuityArgocdV1SetClusterMaintenanceModeRequestSchema` | `src/models/akuity-argocd-v1-set-cluster-maintenance-mode-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateAddonMarketplaceInstall

- **Signature**: `argoCdServiceUpdateAddonMarketplaceInstall(request: ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstallRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateAddonMarketplaceInstallResponse, ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstallError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-marketplace-installs/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateAddonMarketplaceInstallResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstallError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstallRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateAddonMarketplaceInstallRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateAddonMarketplaceInstallRequest` | `akuityArgocdV1UpdateAddonMarketplaceInstallRequestSchema` | `src/models/akuity-argocd-v1-update-addon-marketplace-install-request.ts` |
| `AkuityArgocdV1UpdateAddonMarketplaceInstallResponse` | `akuityArgocdV1UpdateAddonMarketplaceInstallResponseSchema` | `src/models/akuity-argocd-v1-update-addon-marketplace-install-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateAddonMarketplaceInstall1

- **Signature**: `argoCdServiceUpdateAddonMarketplaceInstall1(request: ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstall1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateAddonMarketplaceInstallResponse, ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstall1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-marketplace-installs/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateAddonMarketplaceInstallResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstall1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstall1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateAddonMarketplaceInstallRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateAddonMarketplaceInstallRequest` | `akuityArgocdV1UpdateAddonMarketplaceInstallRequestSchema` | `src/models/akuity-argocd-v1-update-addon-marketplace-install-request.ts` |
| `AkuityArgocdV1UpdateAddonMarketplaceInstallResponse` | `akuityArgocdV1UpdateAddonMarketplaceInstallResponseSchema` | `src/models/akuity-argocd-v1-update-addon-marketplace-install-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstance

- **Signature**: `argoCdServiceUpdateInstance(request: ArgoCdService.ArgoCdServiceUpdateInstanceRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceResponse, ArgoCdService.ArgoCdServiceUpdateInstanceError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceRequest` | `akuityArgocdV1UpdateInstanceRequestSchema` | `src/models/akuity-argocd-v1-update-instance-request.ts` |
| `AkuityArgocdV1UpdateInstanceResponse` | `akuityArgocdV1UpdateInstanceResponseSchema` | `src/models/akuity-argocd-v1-update-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceAccountPassword

- **Signature**: `argoCdServiceUpdateInstanceAccountPassword(request: ArgoCdService.ArgoCdServiceUpdateInstanceAccountPasswordRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceAccountPasswordError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts/{name}/password`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceAccountPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceAccountPasswordRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceAccountPasswordRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceAccountPasswordRequest` | `akuityArgocdV1UpdateInstanceAccountPasswordRequestSchema` | `src/models/akuity-argocd-v1-update-instance-account-password-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceAccountPassword1

- **Signature**: `argoCdServiceUpdateInstanceAccountPassword1(request: ArgoCdService.ArgoCdServiceUpdateInstanceAccountPassword1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceAccountPassword1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts/{name}/password`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceAccountPassword1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceAccountPassword1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceAccountPasswordRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceAccountPasswordRequest` | `akuityArgocdV1UpdateInstanceAccountPasswordRequestSchema` | `src/models/akuity-argocd-v1-update-instance-account-password-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceAddon

- **Signature**: `argoCdServiceUpdateInstanceAddon(request: ArgoCdService.ArgoCdServiceUpdateInstanceAddonRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceAddonResponse, ArgoCdService.ArgoCdServiceUpdateInstanceAddonError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceAddonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceAddonRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceAddonRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceAddonRequest` | `akuityArgocdV1UpdateInstanceAddonRequestSchema` | `src/models/akuity-argocd-v1-update-instance-addon-request.ts` |
| `AkuityArgocdV1UpdateInstanceAddonResponse` | `akuityArgocdV1UpdateInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-update-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceAddon1

- **Signature**: `argoCdServiceUpdateInstanceAddon1(request: ArgoCdService.ArgoCdServiceUpdateInstanceAddon1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceAddonResponse, ArgoCdService.ArgoCdServiceUpdateInstanceAddon1Error>`
- **Wire**: `PUT /ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceAddonResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceAddon1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceAddon1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceAddonRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceAddonRequest` | `akuityArgocdV1UpdateInstanceAddonRequestSchema` | `src/models/akuity-argocd-v1-update-instance-addon-request.ts` |
| `AkuityArgocdV1UpdateInstanceAddonResponse` | `akuityArgocdV1UpdateInstanceAddonResponseSchema` | `src/models/akuity-argocd-v1-update-instance-addon-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceCss

- **Signature**: `argoCdServiceUpdateInstanceCss(request: ArgoCdService.ArgoCdServiceUpdateInstanceCssRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceCssResponse, ArgoCdService.ArgoCdServiceUpdateInstanceCssError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}/css`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceCssResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceCssError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceCssRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceCssRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceCssRequest` | `akuityArgocdV1UpdateInstanceCssRequestSchema` | `src/models/akuity-argocd-v1-update-instance-css-request.ts` |
| `AkuityArgocdV1UpdateInstanceCssResponse` | `akuityArgocdV1UpdateInstanceCssResponseSchema` | `src/models/akuity-argocd-v1-update-instance-css-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceCss1

- **Signature**: `argoCdServiceUpdateInstanceCss1(request: ArgoCdService.ArgoCdServiceUpdateInstanceCss1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceCssResponse, ArgoCdService.ArgoCdServiceUpdateInstanceCss1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/css`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceCssResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceCss1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceCss1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceCssRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceCssRequest` | `akuityArgocdV1UpdateInstanceCssRequestSchema` | `src/models/akuity-argocd-v1-update-instance-css-request.ts` |
| `AkuityArgocdV1UpdateInstanceCssResponse` | `akuityArgocdV1UpdateInstanceCssResponseSchema` | `src/models/akuity-argocd-v1-update-instance-css-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceCluster

- **Signature**: `argoCdServiceUpdateInstanceCluster(request: ArgoCdService.ArgoCdServiceUpdateInstanceClusterRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceClusterResponse, ArgoCdService.ArgoCdServiceUpdateInstanceClusterError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceClusterResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceClusterRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceClusterRequest` | `akuityArgocdV1UpdateInstanceClusterRequestSchema` | `src/models/akuity-argocd-v1-update-instance-cluster-request.ts` |
| `AkuityArgocdV1UpdateInstanceClusterResponse` | `akuityArgocdV1UpdateInstanceClusterResponseSchema` | `src/models/akuity-argocd-v1-update-instance-cluster-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceClusterSupportAccess

- **Signature**: `argoCdServiceUpdateInstanceClusterSupportAccess(request: ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccessRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccessError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}/support-access`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccessRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest` | `akuityArgocdV1UpdateInstanceClusterSupportAccessRequestSchema` | `src/models/akuity-argocd-v1-update-instance-cluster-support-access-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceClusterSupportAccess1

- **Signature**: `argoCdServiceUpdateInstanceClusterSupportAccess1(request: ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccess1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccess1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}/support-access`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccess1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccess1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest` | `akuityArgocdV1UpdateInstanceClusterSupportAccessRequestSchema` | `src/models/akuity-argocd-v1-update-instance-cluster-support-access-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceCluster1

- **Signature**: `argoCdServiceUpdateInstanceCluster1(request: ArgoCdService.ArgoCdServiceUpdateInstanceCluster1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceClusterResponse, ArgoCdService.ArgoCdServiceUpdateInstanceCluster1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceClusterResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceCluster1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceCluster1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceClusterRequest` | `akuityArgocdV1UpdateInstanceClusterRequestSchema` | `src/models/akuity-argocd-v1-update-instance-cluster-request.ts` |
| `AkuityArgocdV1UpdateInstanceClusterResponse` | `akuityArgocdV1UpdateInstanceClusterResponseSchema` | `src/models/akuity-argocd-v1-update-instance-cluster-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceClusters

- **Signature**: `argoCdServiceUpdateInstanceClusters(request: ArgoCdService.ArgoCdServiceUpdateInstanceClustersRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceClustersResponse, ArgoCdService.ArgoCdServiceUpdateInstanceClustersError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}/clusters`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceClustersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceClustersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceClustersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceClustersRequest` | `akuityArgocdV1UpdateInstanceClustersRequestSchema` | `src/models/akuity-argocd-v1-update-instance-clusters-request.ts` |
| `AkuityArgocdV1UpdateInstanceClustersResponse` | `akuityArgocdV1UpdateInstanceClustersResponseSchema` | `src/models/akuity-argocd-v1-update-instance-clusters-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceClustersAgentVersion

- **Signature**: `argoCdServiceUpdateInstanceClustersAgentVersion(request: ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersionError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/agent-version`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest` | `akuityArgocdV1UpdateInstanceClustersAgentVersionRequestSchema` | `src/models/akuity-argocd-v1-update-instance-clusters-agent-version-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceClustersAgentVersion1

- **Signature**: `argoCdServiceUpdateInstanceClustersAgentVersion1(request: ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersion1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersion1Error>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/agent-version`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersion1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersion1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest` | `akuityArgocdV1UpdateInstanceClustersAgentVersionRequestSchema` | `src/models/akuity-argocd-v1-update-instance-clusters-agent-version-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceClusters1

- **Signature**: `argoCdServiceUpdateInstanceClusters1(request: ArgoCdService.ArgoCdServiceUpdateInstanceClusters1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceClustersResponse, ArgoCdService.ArgoCdServiceUpdateInstanceClusters1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/clusters`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceClustersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceClusters1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceClusters1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceClustersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceClustersRequest` | `akuityArgocdV1UpdateInstanceClustersRequestSchema` | `src/models/akuity-argocd-v1-update-instance-clusters-request.ts` |
| `AkuityArgocdV1UpdateInstanceClustersResponse` | `akuityArgocdV1UpdateInstanceClustersResponseSchema` | `src/models/akuity-argocd-v1-update-instance-clusters-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceConfigManagementPlugins

- **Signature**: `argoCdServiceUpdateInstanceConfigManagementPlugins(request: ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPluginsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPluginsError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}/config-management-plugins`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPluginsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPluginsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest` | `akuityArgocdV1UpdateInstanceConfigManagementPluginsRequestSchema` | `src/models/akuity-argocd-v1-update-instance-config-management-plugins-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceConfigManagementPlugins1

- **Signature**: `argoCdServiceUpdateInstanceConfigManagementPlugins1(request: ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPlugins1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPlugins1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/config-management-plugins`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPlugins1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPlugins1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest` | `akuityArgocdV1UpdateInstanceConfigManagementPluginsRequestSchema` | `src/models/akuity-argocd-v1-update-instance-config-management-plugins-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceImageUpdaterConfig

- **Signature**: `argoCdServiceUpdateInstanceImageUpdaterConfig(request: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfigRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfigError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}/image-updater/config`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceImageUpdaterConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceImageUpdaterConfigRequest` | `akuityArgocdV1UpdateInstanceImageUpdaterConfigRequestSchema` | `src/models/akuity-argocd-v1-update-instance-image-updater-config-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceImageUpdaterConfig1

- **Signature**: `argoCdServiceUpdateInstanceImageUpdaterConfig1(request: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfig1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfig1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/image-updater/config`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfig1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfig1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceImageUpdaterConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceImageUpdaterConfigRequest` | `akuityArgocdV1UpdateInstanceImageUpdaterConfigRequestSchema` | `src/models/akuity-argocd-v1-update-instance-image-updater-config-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceImageUpdaterSshConfig

- **Signature**: `argoCdServiceUpdateInstanceImageUpdaterSshConfig(request: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfigRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfigError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}/image-updater/ssh-config`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest` | `akuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequestSchema` | `src/models/akuity-argocd-v1-update-instance-image-updater-ssh-config-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceImageUpdaterSshConfig1

- **Signature**: `argoCdServiceUpdateInstanceImageUpdaterSshConfig1(request: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/image-updater/ssh-config`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest` | `akuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequestSchema` | `src/models/akuity-argocd-v1-update-instance-image-updater-ssh-config-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceNotificationConfig

- **Signature**: `argoCdServiceUpdateInstanceNotificationConfig(request: ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfigRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfigError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}/notifications`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceNotificationConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceNotificationConfigRequest` | `akuityArgocdV1UpdateInstanceNotificationConfigRequestSchema` | `src/models/akuity-argocd-v1-update-instance-notification-config-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceNotificationConfig1

- **Signature**: `argoCdServiceUpdateInstanceNotificationConfig1(request: ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfig1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfig1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/notifications`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfig1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfig1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceNotificationConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceNotificationConfigRequest` | `akuityArgocdV1UpdateInstanceNotificationConfigRequestSchema` | `src/models/akuity-argocd-v1-update-instance-notification-config-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceResourceCustomizations

- **Signature**: `argoCdServiceUpdateInstanceResourceCustomizations(request: ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizationsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizationsError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}/resource-customizations`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest` | `akuityArgocdV1UpdateInstanceResourceCustomizationsRequestSchema` | `src/models/akuity-argocd-v1-update-instance-resource-customizations-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceResourceCustomizations1

- **Signature**: `argoCdServiceUpdateInstanceResourceCustomizations1(request: ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizations1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizations1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/resource-customizations`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizations1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizations1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest` | `akuityArgocdV1UpdateInstanceResourceCustomizationsRequestSchema` | `src/models/akuity-argocd-v1-update-instance-resource-customizations-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceWorkspace

- **Signature**: `argoCdServiceUpdateInstanceWorkspace(request: ArgoCdService.ArgoCdServiceUpdateInstanceWorkspaceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceWorkspaceError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{id}/transfer`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceWorkspaceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceWorkspaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceWorkspaceRequest` | `akuityArgocdV1UpdateInstanceWorkspaceRequestSchema` | `src/models/akuity-argocd-v1-update-instance-workspace-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstanceWorkspace1

- **Signature**: `argoCdServiceUpdateInstanceWorkspace1(request: ArgoCdService.ArgoCdServiceUpdateInstanceWorkspace1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceWorkspace1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/transfer`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstanceWorkspace1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstanceWorkspace1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceWorkspaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceWorkspaceRequest` | `akuityArgocdV1UpdateInstanceWorkspaceRequestSchema` | `src/models/akuity-argocd-v1-update-instance-workspace-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateInstance1

- **Signature**: `argoCdServiceUpdateInstance1(request: ArgoCdService.ArgoCdServiceUpdateInstance1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpdateInstanceResponse, ArgoCdService.ArgoCdServiceUpdateInstance1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpdateInstanceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateInstance1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateInstance1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateInstanceRequest` | `akuityArgocdV1UpdateInstanceRequestSchema` | `src/models/akuity-argocd-v1-update-instance-request.ts` |
| `AkuityArgocdV1UpdateInstanceResponse` | `akuityArgocdV1UpdateInstanceResponseSchema` | `src/models/akuity-argocd-v1-update-instance-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpdateManagedSecret

- **Signature**: `argoCdServiceUpdateManagedSecret(request: ArgoCdService.ArgoCdServiceUpdateManagedSecretRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateManagedSecretError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets/{name}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpdateManagedSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpdateManagedSecretRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpdateManagedSecretRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpdateManagedSecretRequest` | `akuityArgocdV1UpdateManagedSecretRequestSchema` | `src/models/akuity-argocd-v1-update-managed-secret-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpsertInstanceAccount

- **Signature**: `argoCdServiceUpsertInstanceAccount(request: ArgoCdService.ArgoCdServiceUpsertInstanceAccountRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpsertInstanceAccountResponse, ArgoCdService.ArgoCdServiceUpsertInstanceAccountError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts/{name}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpsertInstanceAccountResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpsertInstanceAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpsertInstanceAccountRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpsertInstanceAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpsertInstanceAccountRequest` | `akuityArgocdV1UpsertInstanceAccountRequestSchema` | `src/models/akuity-argocd-v1-upsert-instance-account-request.ts` |
| `AkuityArgocdV1UpsertInstanceAccountResponse` | `akuityArgocdV1UpsertInstanceAccountResponseSchema` | `src/models/akuity-argocd-v1-upsert-instance-account-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceUpsertInstanceAccount1

- **Signature**: `argoCdServiceUpsertInstanceAccount1(request: ArgoCdService.ArgoCdServiceUpsertInstanceAccount1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1UpsertInstanceAccountResponse, ArgoCdService.ArgoCdServiceUpsertInstanceAccount1Error>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts/{name}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityArgocdV1UpsertInstanceAccountResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceUpsertInstanceAccount1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceUpsertInstanceAccount1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityArgocdV1UpsertInstanceAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1UpsertInstanceAccountRequest` | `akuityArgocdV1UpsertInstanceAccountRequestSchema` | `src/models/akuity-argocd-v1-upsert-instance-account-request.ts` |
| `AkuityArgocdV1UpsertInstanceAccountResponse` | `akuityArgocdV1UpsertInstanceAccountResponseSchema` | `src/models/akuity-argocd-v1-upsert-instance-account-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchAddonMarketplaceInstalls

- **Signature**: `argoCdServiceWatchAddonMarketplaceInstalls(request: ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstallsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchAddonMarketplaceInstallsResponse, ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstallsError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-marketplace-installs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchAddonMarketplaceInstallsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstallsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstallsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchAddonMarketplaceInstallsResponse` | `akuityArgocdV1WatchAddonMarketplaceInstallsResponseSchema` | `src/models/akuity-argocd-v1-watch-addon-marketplace-installs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchAddonMarketplaceInstalls1

- **Signature**: `argoCdServiceWatchAddonMarketplaceInstalls1(request: ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstalls1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchAddonMarketplaceInstallsResponse, ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstalls1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/addons/stream/orgs/{organization_id}/argocd/instances/{instance_id}/addon-marketplace-installs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchAddonMarketplaceInstallsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstalls1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstalls1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchAddonMarketplaceInstallsResponse` | `akuityArgocdV1WatchAddonMarketplaceInstallsResponseSchema` | `src/models/akuity-argocd-v1-watch-addon-marketplace-installs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchInstanceAddonRepos

- **Signature**: `argoCdServiceWatchInstanceAddonRepos(request: ArgoCdService.ArgoCdServiceWatchInstanceAddonReposRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchInstanceAddonReposResponse, ArgoCdService.ArgoCdServiceWatchInstanceAddonReposError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchInstanceAddonReposResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchInstanceAddonReposError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchInstanceAddonReposRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `addonRepoId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchInstanceAddonReposResponse` | `akuityArgocdV1WatchInstanceAddonReposResponseSchema` | `src/models/akuity-argocd-v1-watch-instance-addon-repos-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchInstanceAddonRepos1

- **Signature**: `argoCdServiceWatchInstanceAddonRepos1(request: ArgoCdService.ArgoCdServiceWatchInstanceAddonRepos1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchInstanceAddonReposResponse, ArgoCdService.ArgoCdServiceWatchInstanceAddonRepos1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/addons/stream/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchInstanceAddonReposResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchInstanceAddonRepos1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchInstanceAddonRepos1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `addonRepoId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchInstanceAddonReposResponse` | `akuityArgocdV1WatchInstanceAddonReposResponseSchema` | `src/models/akuity-argocd-v1-watch-instance-addon-repos-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchInstanceAddons

- **Signature**: `argoCdServiceWatchInstanceAddons(request: ArgoCdService.ArgoCdServiceWatchInstanceAddonsRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchInstanceAddonsResponse, ArgoCdService.ArgoCdServiceWatchInstanceAddonsError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchInstanceAddonsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchInstanceAddonsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchInstanceAddonsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `addonId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchInstanceAddonsResponse` | `akuityArgocdV1WatchInstanceAddonsResponseSchema` | `src/models/akuity-argocd-v1-watch-instance-addons-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchInstanceAddons1

- **Signature**: `argoCdServiceWatchInstanceAddons1(request: ArgoCdService.ArgoCdServiceWatchInstanceAddons1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchInstanceAddonsResponse, ArgoCdService.ArgoCdServiceWatchInstanceAddons1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/addons/stream/orgs/{organization_id}/argocd/instances/{instance_id}/addons`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchInstanceAddonsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchInstanceAddons1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchInstanceAddons1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `workspaceId` | `query` | — | `string` | no |
| `addonId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchInstanceAddonsResponse` | `akuityArgocdV1WatchInstanceAddonsResponseSchema` | `src/models/akuity-argocd-v1-watch-instance-addons-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchInstanceClusters

- **Signature**: `argoCdServiceWatchInstanceClusters(request: ArgoCdService.ArgoCdServiceWatchInstanceClustersRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchInstanceClustersResponse, ArgoCdService.ArgoCdServiceWatchInstanceClustersError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/argocd/instances/{instance_id}/clusters`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchInstanceClustersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchInstanceClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchInstanceClustersRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `clusterId` | `query` | — | `string` | no |
| `minClusterName` | `query` | — | `string` | no |
| `maxClusterName` | `query` | — | `string` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchInstanceClustersResponse` | `akuityArgocdV1WatchInstanceClustersResponseSchema` | `src/models/akuity-argocd-v1-watch-instance-clusters-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchInstanceClusters1

- **Signature**: `argoCdServiceWatchInstanceClusters1(request: ArgoCdService.ArgoCdServiceWatchInstanceClusters1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchInstanceClustersResponse, ArgoCdService.ArgoCdServiceWatchInstanceClusters1Error>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchInstanceClustersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchInstanceClusters1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchInstanceClusters1Request` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `clusterId` | `query` | — | `string` | no |
| `minClusterName` | `query` | — | `string` | no |
| `maxClusterName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchInstanceClustersResponse` | `akuityArgocdV1WatchInstanceClustersResponseSchema` | `src/models/akuity-argocd-v1-watch-instance-clusters-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchInstances

- **Signature**: `argoCdServiceWatchInstances(request: ArgoCdService.ArgoCdServiceWatchInstancesRequest, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchInstancesResponse, ArgoCdService.ArgoCdServiceWatchInstancesError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/argocd/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchInstancesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `workspaceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchInstancesResponse` | `akuityArgocdV1WatchInstancesResponseSchema` | `src/models/akuity-argocd-v1-watch-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### argoCdServiceWatchInstances1

- **Signature**: `argoCdServiceWatchInstances1(request: ArgoCdService.ArgoCdServiceWatchInstances1Request, options?: RequestOptions): ApiPromise<AkuityArgocdV1WatchInstancesResponse, ArgoCdService.ArgoCdServiceWatchInstances1Error>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityArgocdV1WatchInstancesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `ArgoCdService.ArgoCdServiceWatchInstances1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ArgoCdService.ArgoCdServiceWatchInstances1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityArgocdV1WatchInstancesResponse` | `akuityArgocdV1WatchInstancesResponseSchema` | `src/models/akuity-argocd-v1-watch-instances-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

