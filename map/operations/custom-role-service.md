<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomRoleService — operations

Accessor: `client.customRoleService` · Source: `src/resources/custom-role-service.ts` · 5 operations · Request and error types: namespace `CustomRoleService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `akuity`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### customRoleServiceCreateCustomRole

- **Signature**: `customRoleServiceCreateCustomRole(request: CustomRoleService.CustomRoleServiceCreateCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityCustomroleV1CreateCustomRoleResponse, CustomRoleService.CustomRoleServiceCreateCustomRoleError>`
- **Wire**: `POST /api/v1/customroles`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityCustomroleV1CreateCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `CustomRoleService.CustomRoleServiceCreateCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomRoleService.CustomRoleServiceCreateCustomRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AkuityCustomroleV1CreateCustomRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityCustomroleV1CreateCustomRoleRequest` | `akuityCustomroleV1CreateCustomRoleRequestSchema` | `src/models/akuity-customrole-v1-create-custom-role-request.ts` |
| `AkuityCustomroleV1CreateCustomRoleResponse` | `akuityCustomroleV1CreateCustomRoleResponseSchema` | `src/models/akuity-customrole-v1-create-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### customRoleServiceDeleteCustomRole

- **Signature**: `customRoleServiceDeleteCustomRole(request: CustomRoleService.CustomRoleServiceDeleteCustomRoleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomRoleService.CustomRoleServiceDeleteCustomRoleError>`
- **Wire**: `DELETE /api/v1/customroles/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `CustomRoleService.CustomRoleServiceDeleteCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomRoleService.CustomRoleServiceDeleteCustomRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### customRoleServiceGetCustomRole

- **Signature**: `customRoleServiceGetCustomRole(request: CustomRoleService.CustomRoleServiceGetCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityCustomroleV1GetCustomRoleResponse, CustomRoleService.CustomRoleServiceGetCustomRoleError>`
- **Wire**: `GET /api/v1/customroles/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityCustomroleV1GetCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `CustomRoleService.CustomRoleServiceGetCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomRoleService.CustomRoleServiceGetCustomRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityCustomroleV1GetCustomRoleResponse` | `akuityCustomroleV1GetCustomRoleResponseSchema` | `src/models/akuity-customrole-v1-get-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### customRoleServiceListCustomRoles

- **Signature**: `customRoleServiceListCustomRoles(request?: CustomRoleService.CustomRoleServiceListCustomRolesRequest, options?: RequestOptions): ApiPromise<AkuityCustomroleV1ListCustomRolesResponse, CustomRoleService.CustomRoleServiceListCustomRolesError>`
- **Wire**: `GET /api/v1/customroles`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityCustomroleV1ListCustomRolesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `CustomRoleService.CustomRoleServiceListCustomRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomRoleService.CustomRoleServiceListCustomRolesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `organizationId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityCustomroleV1ListCustomRolesResponse` | `akuityCustomroleV1ListCustomRolesResponseSchema` | `src/models/akuity-customrole-v1-list-custom-roles-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### customRoleServiceUpdateCustomRole

- **Signature**: `customRoleServiceUpdateCustomRole(request: CustomRoleService.CustomRoleServiceUpdateCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityCustomroleV1UpdateCustomRoleResponse, CustomRoleService.CustomRoleServiceUpdateCustomRoleError>`
- **Wire**: `PATCH /api/v1/customroles/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityCustomroleV1UpdateCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `CustomRoleService.CustomRoleServiceUpdateCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomRoleService.CustomRoleServiceUpdateCustomRoleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityCustomroleV1UpdateCustomRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityCustomroleV1UpdateCustomRoleRequest` | `akuityCustomroleV1UpdateCustomRoleRequestSchema` | `src/models/akuity-customrole-v1-update-custom-role-request.ts` |
| `AkuityCustomroleV1UpdateCustomRoleResponse` | `akuityCustomroleV1UpdateCustomRoleResponseSchema` | `src/models/akuity-customrole-v1-update-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

