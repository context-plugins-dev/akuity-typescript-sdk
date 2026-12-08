<!-- Generated file — do not edit; regenerated with the SDK. -->

# AuthService — operations

Accessor: `client.authService` · Source: `src/resources/auth-service.ts` · 4 operations · Request and error types: namespace `AuthService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `akuity`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### authServiceGetDeviceCode

- **Signature**: `authServiceGetDeviceCode(options?: RequestOptions): ApiPromise<AkuityAuthV1GetDeviceCodeResponse, AuthService.AuthServiceGetDeviceCodeError>`
- **Wire**: `GET /api/v1/auth/device-code`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityAuthV1GetDeviceCodeResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `AuthService.AuthServiceGetDeviceCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityAuthV1GetDeviceCodeResponse` | `akuityAuthV1GetDeviceCodeResponseSchema` | `src/models/akuity-auth-v1-get-device-code-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### authServiceGetDeviceToken

- **Signature**: `authServiceGetDeviceToken(request: AuthService.AuthServiceGetDeviceTokenRequest, options?: RequestOptions): ApiPromise<AkuityAuthV1GetDeviceTokenResponse, AuthService.AuthServiceGetDeviceTokenError>`
- **Wire**: `POST /api/v1/auth/device-token`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityAuthV1GetDeviceTokenResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `AuthService.AuthServiceGetDeviceTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthService.AuthServiceGetDeviceTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AkuityAuthV1GetDeviceTokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityAuthV1GetDeviceTokenRequest` | `akuityAuthV1GetDeviceTokenRequestSchema` | `src/models/akuity-auth-v1-get-device-token-request.ts` |
| `AkuityAuthV1GetDeviceTokenResponse` | `akuityAuthV1GetDeviceTokenResponseSchema` | `src/models/akuity-auth-v1-get-device-token-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### authServiceGetOidcProviderDetails

- **Signature**: `authServiceGetOidcProviderDetails(request?: AuthService.AuthServiceGetOidcProviderDetailsRequest, options?: RequestOptions): ApiPromise<AkuityAuthV1GetOidcProviderDetailsResponse, AuthService.AuthServiceGetOidcProviderDetailsError>`
- **Wire**: `GET /api/v1/oidc/provider-details`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityAuthV1GetOidcProviderDetailsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `AuthService.AuthServiceGetOidcProviderDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthService.AuthServiceGetOidcProviderDetailsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `discoveryUrl` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityAuthV1GetOidcProviderDetailsResponse` | `akuityAuthV1GetOidcProviderDetailsResponseSchema` | `src/models/akuity-auth-v1-get-oidc-provider-details-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### authServiceRefreshAccessToken

- **Signature**: `authServiceRefreshAccessToken(request: AuthService.AuthServiceRefreshAccessTokenRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AuthService.AuthServiceRefreshAccessTokenError>`
- **Wire**: `POST /api/v1/auth/refresh-token`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `AuthService.AuthServiceRefreshAccessTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthService.AuthServiceRefreshAccessTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

