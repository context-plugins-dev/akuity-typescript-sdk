<!-- Generated file — do not edit; regenerated with the SDK. -->

# OrganizationService — operations

Accessor: `client.organizationService` · Source: `src/resources/organization-service.ts` · 192 operations · Request and error types: namespace `OrganizationService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `akuity`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### organizationServiceAddTeamMember

- **Signature**: `organizationServiceAddTeamMember(request: OrganizationService.OrganizationServiceAddTeamMemberRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1AddTeamMemberResponse, OrganizationService.OrganizationServiceAddTeamMemberError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/teams/{team_name}/members`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1AddTeamMemberResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceAddTeamMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceAddTeamMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `teamName` | `path` | `team_name` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1AddTeamMemberRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1AddTeamMemberRequest` | `akuityOrganizationV1AddTeamMemberRequestSchema` | `src/models/akuity-organization-v1-add-team-member-request.ts` |
| `AkuityOrganizationV1AddTeamMemberResponse` | `akuityOrganizationV1AddTeamMemberResponseSchema` | `src/models/akuity-organization-v1-add-team-member-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceAddWorkspaceMember

- **Signature**: `organizationServiceAddWorkspaceMember(request: OrganizationService.OrganizationServiceAddWorkspaceMemberRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1AddWorkspaceMemberResponse, OrganizationService.OrganizationServiceAddWorkspaceMemberError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/member`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1AddWorkspaceMemberResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceAddWorkspaceMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceAddWorkspaceMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1AddWorkspaceMemberRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1AddWorkspaceMemberRequest` | `akuityOrganizationV1AddWorkspaceMemberRequestSchema` | `src/models/akuity-organization-v1-add-workspace-member-request.ts` |
| `AkuityOrganizationV1AddWorkspaceMemberResponse` | `akuityOrganizationV1AddWorkspaceMemberResponseSchema` | `src/models/akuity-organization-v1-add-workspace-member-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceBillingCheckout

- **Signature**: `organizationServiceBillingCheckout(request: OrganizationService.OrganizationServiceBillingCheckoutRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1BillingCheckoutResponse, OrganizationService.OrganizationServiceBillingCheckoutError>`
- **Wire**: `POST /api/v1/organizations/{id}/checkout`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1BillingCheckoutResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceBillingCheckoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceBillingCheckoutRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1BillingCheckoutRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1BillingCheckoutRequest` | `akuityOrganizationV1BillingCheckoutRequestSchema` | `src/models/akuity-organization-v1-billing-checkout-request.ts` |
| `AkuityOrganizationV1BillingCheckoutResponse` | `akuityOrganizationV1BillingCheckoutResponseSchema` | `src/models/akuity-organization-v1-billing-checkout-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCancelSubscription

- **Signature**: `organizationServiceCancelSubscription(request: OrganizationService.OrganizationServiceCancelSubscriptionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceCancelSubscriptionError>`
- **Wire**: `POST /api/v1/organizations/{organization_id}/billing/subscription/cancel`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCancelSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCancelSubscriptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CancelSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CancelSubscriptionRequest` | `akuityOrganizationV1CancelSubscriptionRequestSchema` | `src/models/akuity-organization-v1-cancel-subscription-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateAiConversation

- **Signature**: `organizationServiceCreateAiConversation(request: OrganizationService.OrganizationServiceCreateAiConversationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateAiConversationResponse, OrganizationService.OrganizationServiceCreateAiConversationError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/ai/conversations`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateAiConversationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateAiConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateAiConversationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateAiConversationRequest` | `akuityOrganizationV1CreateAiConversationRequestSchema` | `src/models/akuity-organization-v1-create-ai-conversation-request.ts` |
| `AkuityOrganizationV1CreateAiConversationResponse` | `akuityOrganizationV1CreateAiConversationResponseSchema` | `src/models/akuity-organization-v1-create-ai-conversation-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateAiConversation1

- **Signature**: `organizationServiceCreateAiConversation1(request: OrganizationService.OrganizationServiceCreateAiConversation1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateAiConversationResponse, OrganizationService.OrganizationServiceCreateAiConversation1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateAiConversationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateAiConversation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateAiConversation1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateAiConversationRequest` | `akuityOrganizationV1CreateAiConversationRequestSchema` | `src/models/akuity-organization-v1-create-ai-conversation-request.ts` |
| `AkuityOrganizationV1CreateAiConversationResponse` | `akuityOrganizationV1CreateAiConversationResponseSchema` | `src/models/akuity-organization-v1-create-ai-conversation-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateAiMessage

- **Signature**: `organizationServiceCreateAiMessage(request: OrganizationService.OrganizationServiceCreateAiMessageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceCreateAiMessageError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/messages`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateAiMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateAiMessageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateAiMessageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateAiMessageRequest` | `akuityOrganizationV1CreateAiMessageRequestSchema` | `src/models/akuity-organization-v1-create-ai-message-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateAiMessage1

- **Signature**: `organizationServiceCreateAiMessage1(request: OrganizationService.OrganizationServiceCreateAiMessage1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceCreateAiMessage1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/messages`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateAiMessage1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateAiMessage1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateAiMessageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateAiMessageRequest` | `akuityOrganizationV1CreateAiMessageRequestSchema` | `src/models/akuity-organization-v1-create-ai-message-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateCustomRole

- **Signature**: `organizationServiceCreateCustomRole(request: OrganizationService.OrganizationServiceCreateCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateCustomRoleResponse, OrganizationService.OrganizationServiceCreateCustomRoleError>`
- **Wire**: `POST /api/v1/organizations/{organization_id}/custom-roles`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateCustomRoleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateCustomRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateCustomRoleRequest` | `akuityOrganizationV1CreateCustomRoleRequestSchema` | `src/models/akuity-organization-v1-create-custom-role-request.ts` |
| `AkuityOrganizationV1CreateCustomRoleResponse` | `akuityOrganizationV1CreateCustomRoleResponseSchema` | `src/models/akuity-organization-v1-create-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateIncident

- **Signature**: `organizationServiceCreateIncident(request: OrganizationService.OrganizationServiceCreateIncidentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceCreateIncidentError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/ai/incidents`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateIncidentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateIncidentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateNotificationConfig

- **Signature**: `organizationServiceCreateNotificationConfig(request: OrganizationService.OrganizationServiceCreateNotificationConfigRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateNotificationConfigResponse, OrganizationService.OrganizationServiceCreateNotificationConfigError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/notification-configs`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateNotificationConfigResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateNotificationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateNotificationConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateNotificationConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateNotificationConfigRequest` | `akuityOrganizationV1CreateNotificationConfigRequestSchema` | `src/models/akuity-organization-v1-create-notification-config-request.ts` |
| `AkuityOrganizationV1CreateNotificationConfigResponse` | `akuityOrganizationV1CreateNotificationConfigResponseSchema` | `src/models/akuity-organization-v1-create-notification-config-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateOrganization

- **Signature**: `organizationServiceCreateOrganization(request: OrganizationService.OrganizationServiceCreateOrganizationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateOrganizationResponse, OrganizationService.OrganizationServiceCreateOrganizationError>`
- **Wire**: `POST /api/v1/organizations`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateOrganizationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateOrganizationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AkuityOrganizationV1CreateOrganizationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateOrganizationRequest` | `akuityOrganizationV1CreateOrganizationRequestSchema` | `src/models/akuity-organization-v1-create-organization-request.ts` |
| `AkuityOrganizationV1CreateOrganizationResponse` | `akuityOrganizationV1CreateOrganizationResponseSchema` | `src/models/akuity-organization-v1-create-organization-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateOrganizationApiKey

- **Signature**: `organizationServiceCreateOrganizationApiKey(request: OrganizationService.OrganizationServiceCreateOrganizationApiKeyRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateOrganizationApiKeyResponse, OrganizationService.OrganizationServiceCreateOrganizationApiKeyError>`
- **Wire**: `POST /api/v1/organizations/{id}/apikeys`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateOrganizationApiKeyResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateOrganizationApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateOrganizationApiKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1CreateOrganizationApiKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateOrganizationApiKeyRequest` | `akuityOrganizationV1CreateOrganizationApiKeyRequestSchema` | `src/models/akuity-organization-v1-create-organization-api-key-request.ts` |
| `AkuityOrganizationV1CreateOrganizationApiKeyResponse` | `akuityOrganizationV1CreateOrganizationApiKeyResponseSchema` | `src/models/akuity-organization-v1-create-organization-api-key-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateTeam

- **Signature**: `organizationServiceCreateTeam(request: OrganizationService.OrganizationServiceCreateTeamRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateTeamResponse, OrganizationService.OrganizationServiceCreateTeamError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/teams`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateTeamResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateTeamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateTeamRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateTeamRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateTeamRequest` | `akuityOrganizationV1CreateTeamRequestSchema` | `src/models/akuity-organization-v1-create-team-request.ts` |
| `AkuityOrganizationV1CreateTeamResponse` | `akuityOrganizationV1CreateTeamResponseSchema` | `src/models/akuity-organization-v1-create-team-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateWorkspace

- **Signature**: `organizationServiceCreateWorkspace(request: OrganizationService.OrganizationServiceCreateWorkspaceRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateWorkspaceResponse, OrganizationService.OrganizationServiceCreateWorkspaceError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/workspaces`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateWorkspaceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateWorkspaceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateWorkspaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateWorkspaceRequest` | `akuityOrganizationV1CreateWorkspaceRequestSchema` | `src/models/akuity-organization-v1-create-workspace-request.ts` |
| `AkuityOrganizationV1CreateWorkspaceResponse` | `akuityOrganizationV1CreateWorkspaceResponseSchema` | `src/models/akuity-organization-v1-create-workspace-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateWorkspaceApiKey

- **Signature**: `organizationServiceCreateWorkspaceApiKey(request: OrganizationService.OrganizationServiceCreateWorkspaceApiKeyRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateWorkspaceApiKeyResponse, OrganizationService.OrganizationServiceCreateWorkspaceApiKeyError>`
- **Wire**: `POST /api/v1/organizations/{id}/workspaces/{workspace_id}/apikeys`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateWorkspaceApiKeyResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateWorkspaceApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateWorkspaceApiKeyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateWorkspaceApiKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateWorkspaceApiKeyRequest` | `akuityOrganizationV1CreateWorkspaceApiKeyRequestSchema` | `src/models/akuity-organization-v1-create-workspace-api-key-request.ts` |
| `AkuityOrganizationV1CreateWorkspaceApiKeyResponse` | `akuityOrganizationV1CreateWorkspaceApiKeyResponseSchema` | `src/models/akuity-organization-v1-create-workspace-api-key-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceCreateWorkspaceCustomRole

- **Signature**: `organizationServiceCreateWorkspaceCustomRole(request: OrganizationService.OrganizationServiceCreateWorkspaceCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1CreateWorkspaceCustomRoleResponse, OrganizationService.OrganizationServiceCreateWorkspaceCustomRoleError>`
- **Wire**: `POST /api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1CreateWorkspaceCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceCreateWorkspaceCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceCreateWorkspaceCustomRoleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1CreateWorkspaceCustomRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1CreateWorkspaceCustomRoleRequest` | `akuityOrganizationV1CreateWorkspaceCustomRoleRequestSchema` | `src/models/akuity-organization-v1-create-workspace-custom-role-request.ts` |
| `AkuityOrganizationV1CreateWorkspaceCustomRoleResponse` | `akuityOrganizationV1CreateWorkspaceCustomRoleResponseSchema` | `src/models/akuity-organization-v1-create-workspace-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteAiConversation

- **Signature**: `organizationServiceDeleteAiConversation(request: OrganizationService.OrganizationServiceDeleteAiConversationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteAiConversationError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/ai/conversations/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteAiConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteAiConversationRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteAiConversation1

- **Signature**: `organizationServiceDeleteAiConversation1(request: OrganizationService.OrganizationServiceDeleteAiConversation1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteAiConversation1Error>`
- **Wire**: `DELETE /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteAiConversation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteAiConversation1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteCustomRole

- **Signature**: `organizationServiceDeleteCustomRole(request: OrganizationService.OrganizationServiceDeleteCustomRoleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteCustomRoleError>`
- **Wire**: `DELETE /api/v1/organizations/{organization_id}/custom-roles/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteCustomRoleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteKubernetesResource

- **Signature**: `organizationServiceDeleteKubernetesResource(request: OrganizationService.OrganizationServiceDeleteKubernetesResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteKubernetesResourceError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/k8s/instances/{instance_id}/clusters/{cluster_id}/resources/{resource_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteKubernetesResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteKubernetesResourceRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `clusterId` | `path` | `cluster_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteKubernetesResource1

- **Signature**: `organizationServiceDeleteKubernetesResource1(request: OrganizationService.OrganizationServiceDeleteKubernetesResource1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteKubernetesResource1Error>`
- **Wire**: `DELETE /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/instances/{instance_id}/clusters/{cluster_id}/resources/{resource_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteKubernetesResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteKubernetesResource1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `clusterId` | `path` | `cluster_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteNotificationConfig

- **Signature**: `organizationServiceDeleteNotificationConfig(request: OrganizationService.OrganizationServiceDeleteNotificationConfigRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteNotificationConfigError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/notification-configs/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteNotificationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteNotificationConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteOrganization

- **Signature**: `organizationServiceDeleteOrganization(request: OrganizationService.OrganizationServiceDeleteOrganizationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteOrganizationError>`
- **Wire**: `DELETE /api/v1/organizations/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteOrganizationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteOrganizationDomain

- **Signature**: `organizationServiceDeleteOrganizationDomain(request: OrganizationService.OrganizationServiceDeleteOrganizationDomainRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteOrganizationDomainError>`
- **Wire**: `DELETE /api/v1/organizations/{organization_id}/domains/{domain}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteOrganizationDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteOrganizationDomainRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `domain` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteSsoConfiguration

- **Signature**: `organizationServiceDeleteSsoConfiguration(request: OrganizationService.OrganizationServiceDeleteSsoConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteSsoConfigurationError>`
- **Wire**: `DELETE /api/v1/organizations/{id}/sso/configuration`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteSsoConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteSsoConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteTeam

- **Signature**: `organizationServiceDeleteTeam(request: OrganizationService.OrganizationServiceDeleteTeamRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteTeamError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/teams/{name}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteTeamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteTeamRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteWorkspace

- **Signature**: `organizationServiceDeleteWorkspace(request: OrganizationService.OrganizationServiceDeleteWorkspaceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteWorkspaceError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteWorkspaceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceDeleteWorkspaceCustomRole

- **Signature**: `organizationServiceDeleteWorkspaceCustomRole(request: OrganizationService.OrganizationServiceDeleteWorkspaceCustomRoleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteWorkspaceCustomRoleError>`
- **Wire**: `DELETE /api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceDeleteWorkspaceCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceDeleteWorkspaceCustomRoleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceEnsureSsoConfiguration

- **Signature**: `organizationServiceEnsureSsoConfiguration(request: OrganizationService.OrganizationServiceEnsureSsoConfigurationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1EnsureSsoConfigurationResponse, OrganizationService.OrganizationServiceEnsureSsoConfigurationError>`
- **Wire**: `PUT /api/v1/organizations/{id}/sso/configuration`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1EnsureSsoConfigurationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceEnsureSsoConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceEnsureSsoConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1EnsureSsoConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1EnsureSsoConfigurationRequest` | `akuityOrganizationV1EnsureSsoConfigurationRequestSchema` | `src/models/akuity-organization-v1-ensure-sso-configuration-request.ts` |
| `AkuityOrganizationV1EnsureSsoConfigurationResponse` | `akuityOrganizationV1EnsureSsoConfigurationResponseSchema` | `src/models/akuity-organization-v1-ensure-sso-configuration-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAiConversation

- **Signature**: `organizationServiceGetAiConversation(request: OrganizationService.OrganizationServiceGetAiConversationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAiConversationResponse, OrganizationService.OrganizationServiceGetAiConversationError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/ai/conversations/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAiConversationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAiConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAiConversationRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAiConversationResponse` | `akuityOrganizationV1GetAiConversationResponseSchema` | `src/models/akuity-organization-v1-get-ai-conversation-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAiConversationStream

- **Signature**: `organizationServiceGetAiConversationStream(request: OrganizationService.OrganizationServiceGetAiConversationStreamRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAiConversationStreamResponse, OrganizationService.OrganizationServiceGetAiConversationStreamError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/ai/conversations/{id}/messages`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAiConversationStreamResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAiConversationStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAiConversationStreamRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAiConversationStreamResponse` | `akuityOrganizationV1GetAiConversationStreamResponseSchema` | `src/models/akuity-organization-v1-get-ai-conversation-stream-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAiConversationStream1

- **Signature**: `organizationServiceGetAiConversationStream1(request: OrganizationService.OrganizationServiceGetAiConversationStream1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAiConversationStreamResponse, OrganizationService.OrganizationServiceGetAiConversationStream1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/ai/conversations/{id}/messages`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAiConversationStreamResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAiConversationStream1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAiConversationStream1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAiConversationStreamResponse` | `akuityOrganizationV1GetAiConversationStreamResponseSchema` | `src/models/akuity-organization-v1-get-ai-conversation-stream-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAiConversation1

- **Signature**: `organizationServiceGetAiConversation1(request: OrganizationService.OrganizationServiceGetAiConversation1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAiConversationResponse, OrganizationService.OrganizationServiceGetAiConversation1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAiConversationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAiConversation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAiConversation1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAiConversationResponse` | `akuityOrganizationV1GetAiConversationResponseSchema` | `src/models/akuity-organization-v1-get-ai-conversation-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAiModels

- **Signature**: `organizationServiceGetAiModels(request: OrganizationService.OrganizationServiceGetAiModelsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAiModelsResponse, OrganizationService.OrganizationServiceGetAiModelsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/ai/models`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAiModelsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAiModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAiModelsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAiModelsResponse` | `akuityOrganizationV1GetAiModelsResponseSchema` | `src/models/akuity-organization-v1-get-ai-models-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAiModels1

- **Signature**: `organizationServiceGetAiModels1(request: OrganizationService.OrganizationServiceGetAiModels1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAiModelsResponse, OrganizationService.OrganizationServiceGetAiModels1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/models`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAiModelsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAiModels1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAiModels1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAiModelsResponse` | `akuityOrganizationV1GetAiModelsResponseSchema` | `src/models/akuity-organization-v1-get-ai-models-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAiProviderModels

- **Signature**: `organizationServiceGetAiProviderModels(request: OrganizationService.OrganizationServiceGetAiProviderModelsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAiProviderModelsResponse, OrganizationService.OrganizationServiceGetAiProviderModelsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/ai/provider-models/{provider}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAiProviderModelsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAiProviderModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAiProviderModelsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `provider` | `path` | — | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |
| `apiBase` | `query` | — | `string` | no |
| `apiKey` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAiProviderModelsResponse` | `akuityOrganizationV1GetAiProviderModelsResponseSchema` | `src/models/akuity-organization-v1-get-ai-provider-models-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAiProviderModels1

- **Signature**: `organizationServiceGetAiProviderModels1(request: OrganizationService.OrganizationServiceGetAiProviderModels1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAiProviderModelsResponse, OrganizationService.OrganizationServiceGetAiProviderModels1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/provider-models/{provider}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAiProviderModelsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAiProviderModels1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAiProviderModels1Request` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `provider` | `path` | — | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |
| `apiBase` | `query` | — | `string` | no |
| `apiKey` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAiProviderModelsResponse` | `akuityOrganizationV1GetAiProviderModelsResponseSchema` | `src/models/akuity-organization-v1-get-ai-provider-models-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAuditLogs

- **Signature**: `organizationServiceGetAuditLogs(request: OrganizationService.OrganizationServiceGetAuditLogsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAuditLogsResponse, OrganizationService.OrganizationServiceGetAuditLogsError>`
- **Wire**: `GET /api/v1/organizations/{id}/audit-logs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAuditLogsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAuditLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAuditLogsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAuditLogsResponse` | `akuityOrganizationV1GetAuditLogsResponseSchema` | `src/models/akuity-organization-v1-get-audit-logs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAuditLogsInCsv

- **Signature**: `organizationServiceGetAuditLogsInCsv(request: OrganizationService.OrganizationServiceGetAuditLogsInCsvRequest, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceGetAuditLogsInCsvError>`
- **Wire**: `GET /api/v1/organizations/{id}/csv-audit-logs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAuditLogsInCsvError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAuditLogsInCsvRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetAvailableAddons

- **Signature**: `organizationServiceGetAvailableAddons(request: OrganizationService.OrganizationServiceGetAvailableAddonsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetAvailableAddonsResponse, OrganizationService.OrganizationServiceGetAvailableAddonsError>`
- **Wire**: `GET /api/v1/organizations/{id}/billing/{plan}/addons`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetAvailableAddonsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetAvailableAddonsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetAvailableAddonsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `plan` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetAvailableAddonsResponse` | `akuityOrganizationV1GetAvailableAddonsResponseSchema` | `src/models/akuity-organization-v1-get-available-addons-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetCustomRole

- **Signature**: `organizationServiceGetCustomRole(request: OrganizationService.OrganizationServiceGetCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetCustomRoleResponse, OrganizationService.OrganizationServiceGetCustomRoleError>`
- **Wire**: `GET /api/v1/organizations/{organization_id}/custom-roles/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetCustomRoleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetCustomRoleResponse` | `akuityOrganizationV1GetCustomRoleResponseSchema` | `src/models/akuity-organization-v1-get-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetCustomerDetails

- **Signature**: `organizationServiceGetCustomerDetails(request: OrganizationService.OrganizationServiceGetCustomerDetailsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetCustomerDetailsResponse, OrganizationService.OrganizationServiceGetCustomerDetailsError>`
- **Wire**: `GET /api/v1/organizations/{id}/billing/customer`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetCustomerDetailsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetCustomerDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetCustomerDetailsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetCustomerDetailsResponse` | `akuityOrganizationV1GetCustomerDetailsResponseSchema` | `src/models/akuity-organization-v1-get-customer-details-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetFeatureStatuses

- **Signature**: `organizationServiceGetFeatureStatuses(request: OrganizationService.OrganizationServiceGetFeatureStatusesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetFeatureStatusesResponse, OrganizationService.OrganizationServiceGetFeatureStatusesError>`
- **Wire**: `GET /api/v1/organizations/{id}/feature-statuses`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetFeatureStatusesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetFeatureStatusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetFeatureStatusesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetFeatureStatusesResponse` | `akuityOrganizationV1GetFeatureStatusesResponseSchema` | `src/models/akuity-organization-v1-get-feature-statuses-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubeVisionUsage

- **Signature**: `organizationServiceGetKubeVisionUsage(request: OrganizationService.OrganizationServiceGetKubeVisionUsageRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubeVisionUsageResponse, OrganizationService.OrganizationServiceGetKubeVisionUsageError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/usage`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubeVisionUsageResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubeVisionUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubeVisionUsageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubeVisionUsageResponse` | `akuityOrganizationV1GetKubeVisionUsageResponseSchema` | `src/models/akuity-organization-v1-get-kube-vision-usage-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubeVisionUsageToCsv

- **Signature**: `organizationServiceGetKubeVisionUsageToCsv(request: OrganizationService.OrganizationServiceGetKubeVisionUsageToCsvRequest, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceGetKubeVisionUsageToCsvError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/k8s/usage-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubeVisionUsageToCsvError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubeVisionUsageToCsvRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesAssistantSuggestion

- **Signature**: `organizationServiceGetKubernetesAssistantSuggestion(request: OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestionRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse, OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestionError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/assistant-suggestion`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest` | `akuityOrganizationV1GetKubernetesAssistantSuggestionRequestSchema` | `src/models/akuity-organization-v1-get-kubernetes-assistant-suggestion-request.ts` |
| `AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse` | `akuityOrganizationV1GetKubernetesAssistantSuggestionResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-assistant-suggestion-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesAssistantSuggestion1

- **Signature**: `organizationServiceGetKubernetesAssistantSuggestion1(request: OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestion1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse, OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestion1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/assistant-suggestion`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestion1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestion1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest` | `akuityOrganizationV1GetKubernetesAssistantSuggestionRequestSchema` | `src/models/akuity-organization-v1-get-kubernetes-assistant-suggestion-request.ts` |
| `AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse` | `akuityOrganizationV1GetKubernetesAssistantSuggestionResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-assistant-suggestion-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesClusterDetail

- **Signature**: `organizationServiceGetKubernetesClusterDetail(request: OrganizationService.OrganizationServiceGetKubernetesClusterDetailRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesClusterDetailResponse, OrganizationService.OrganizationServiceGetKubernetesClusterDetailError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/instances/{instance_id}/clusters/{cluster_id}/detail`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesClusterDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesClusterDetailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesClusterDetailRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `clusterId` | `path` | `cluster_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesClusterDetailResponse` | `akuityOrganizationV1GetKubernetesClusterDetailResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-cluster-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesClusterDetail1

- **Signature**: `organizationServiceGetKubernetesClusterDetail1(request: OrganizationService.OrganizationServiceGetKubernetesClusterDetail1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesClusterDetailResponse, OrganizationService.OrganizationServiceGetKubernetesClusterDetail1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/instances/{instance_id}/clusters/{cluster_id}/detail`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesClusterDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesClusterDetail1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesClusterDetail1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `path` | `instance_id` | `string` | yes |
| `clusterId` | `path` | `cluster_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesClusterDetailResponse` | `akuityOrganizationV1GetKubernetesClusterDetailResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-cluster-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesContainer

- **Signature**: `organizationServiceGetKubernetesContainer(request: OrganizationService.OrganizationServiceGetKubernetesContainerRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesContainerResponse, OrganizationService.OrganizationServiceGetKubernetesContainerError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/containers/{container_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesContainerResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesContainerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesContainerRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `containerId` | `path` | `container_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesContainerResponse` | `akuityOrganizationV1GetKubernetesContainerResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-container-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesContainer1

- **Signature**: `organizationServiceGetKubernetesContainer1(request: OrganizationService.OrganizationServiceGetKubernetesContainer1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesContainerResponse, OrganizationService.OrganizationServiceGetKubernetesContainer1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/containers/{container_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesContainerResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesContainer1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesContainer1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `containerId` | `path` | `container_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesContainerResponse` | `akuityOrganizationV1GetKubernetesContainerResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-container-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesEvents

- **Signature**: `organizationServiceGetKubernetesEvents(request: OrganizationService.OrganizationServiceGetKubernetesEventsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesEventsResponse, OrganizationService.OrganizationServiceGetKubernetesEventsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/events`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesEventsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesEventsResponse` | `akuityOrganizationV1GetKubernetesEventsResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesEvents1

- **Signature**: `organizationServiceGetKubernetesEvents1(request: OrganizationService.OrganizationServiceGetKubernetesEvents1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesEventsResponse, OrganizationService.OrganizationServiceGetKubernetesEvents1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/events`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesEvents1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesEvents1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesEventsResponse` | `akuityOrganizationV1GetKubernetesEventsResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesImageDetail

- **Signature**: `organizationServiceGetKubernetesImageDetail(request: OrganizationService.OrganizationServiceGetKubernetesImageDetailRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesImageDetailResponse, OrganizationService.OrganizationServiceGetKubernetesImageDetailError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/images/detail`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesImageDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesImageDetailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesImageDetailRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |
| `imageId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesImageDetailResponse` | `akuityOrganizationV1GetKubernetesImageDetailResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-image-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesImageDetail1

- **Signature**: `organizationServiceGetKubernetesImageDetail1(request: OrganizationService.OrganizationServiceGetKubernetesImageDetail1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesImageDetailResponse, OrganizationService.OrganizationServiceGetKubernetesImageDetail1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/images/detail`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesImageDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesImageDetail1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesImageDetail1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |
| `imageId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesImageDetailResponse` | `akuityOrganizationV1GetKubernetesImageDetailResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-image-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesLogs

- **Signature**: `organizationServiceGetKubernetesLogs(request: OrganizationService.OrganizationServiceGetKubernetesLogsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesLogsResponse, OrganizationService.OrganizationServiceGetKubernetesLogsError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/k8s/resources/{resource_id}/logs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesLogsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesLogsRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |
| `sinceSeconds` | `query` | — | `string` | no |
| `tailLines` | `query` | — | `string` | no |
| `follow` | `query` | — | `boolean` | no |
| `previous` | `query` | — | `boolean` | no |
| `filter` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesLogsResponse` | `akuityOrganizationV1GetKubernetesLogsResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-logs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesLogs1

- **Signature**: `organizationServiceGetKubernetesLogs1(request: OrganizationService.OrganizationServiceGetKubernetesLogs1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesLogsResponse, OrganizationService.OrganizationServiceGetKubernetesLogs1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/resources/{resource_id}/logs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesLogsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesLogs1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesLogs1Request` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |
| `sinceSeconds` | `query` | — | `string` | no |
| `tailLines` | `query` | — | `string` | no |
| `follow` | `query` | — | `boolean` | no |
| `previous` | `query` | — | `boolean` | no |
| `filter` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesLogsResponse` | `akuityOrganizationV1GetKubernetesLogsResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-logs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesManifest

- **Signature**: `organizationServiceGetKubernetesManifest(request: OrganizationService.OrganizationServiceGetKubernetesManifestRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesManifestResponse, OrganizationService.OrganizationServiceGetKubernetesManifestError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/manifest`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesManifestResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesManifestRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesManifestResponse` | `akuityOrganizationV1GetKubernetesManifestResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-manifest-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesManifest1

- **Signature**: `organizationServiceGetKubernetesManifest1(request: OrganizationService.OrganizationServiceGetKubernetesManifest1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesManifestResponse, OrganizationService.OrganizationServiceGetKubernetesManifest1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/manifest`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesManifestResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesManifest1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesManifest1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesManifestResponse` | `akuityOrganizationV1GetKubernetesManifestResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-manifest-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesNamespaceDetail

- **Signature**: `organizationServiceGetKubernetesNamespaceDetail(request: OrganizationService.OrganizationServiceGetKubernetesNamespaceDetailRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesNamespaceDetailResponse, OrganizationService.OrganizationServiceGetKubernetesNamespaceDetailError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/namespaces-details/{namespace_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesNamespaceDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesNamespaceDetailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesNamespaceDetailRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `namespaceId` | `path` | `namespace_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesNamespaceDetailResponse` | `akuityOrganizationV1GetKubernetesNamespaceDetailResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-namespace-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesNamespaceDetail1

- **Signature**: `organizationServiceGetKubernetesNamespaceDetail1(request: OrganizationService.OrganizationServiceGetKubernetesNamespaceDetail1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesNamespaceDetailResponse, OrganizationService.OrganizationServiceGetKubernetesNamespaceDetail1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/namespaces-details/{namespace_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesNamespaceDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesNamespaceDetail1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesNamespaceDetail1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `namespaceId` | `path` | `namespace_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesNamespaceDetailResponse` | `akuityOrganizationV1GetKubernetesNamespaceDetailResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-namespace-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesNode

- **Signature**: `organizationServiceGetKubernetesNode(request: OrganizationService.OrganizationServiceGetKubernetesNodeRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesNodeResponse, OrganizationService.OrganizationServiceGetKubernetesNodeError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/nodes/{node_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesNodeResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesNodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesNodeRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `nodeId` | `path` | `node_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesNodeResponse` | `akuityOrganizationV1GetKubernetesNodeResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-node-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesNode1

- **Signature**: `organizationServiceGetKubernetesNode1(request: OrganizationService.OrganizationServiceGetKubernetesNode1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesNodeResponse, OrganizationService.OrganizationServiceGetKubernetesNode1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/nodes/{node_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesNodeResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesNode1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesNode1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `nodeId` | `path` | `node_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesNodeResponse` | `akuityOrganizationV1GetKubernetesNodeResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-node-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesPod

- **Signature**: `organizationServiceGetKubernetesPod(request: OrganizationService.OrganizationServiceGetKubernetesPodRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesPodResponse, OrganizationService.OrganizationServiceGetKubernetesPodError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/pods/{pod_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesPodResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesPodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesPodRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `podId` | `path` | `pod_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesPodResponse` | `akuityOrganizationV1GetKubernetesPodResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-pod-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesPod1

- **Signature**: `organizationServiceGetKubernetesPod1(request: OrganizationService.OrganizationServiceGetKubernetesPod1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesPodResponse, OrganizationService.OrganizationServiceGetKubernetesPod1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/pods/{pod_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesPodResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesPod1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesPod1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `podId` | `path` | `pod_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesPodResponse` | `akuityOrganizationV1GetKubernetesPodResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-pod-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesResourceDetail

- **Signature**: `organizationServiceGetKubernetesResourceDetail(request: OrganizationService.OrganizationServiceGetKubernetesResourceDetailRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesResourceDetailResponse, OrganizationService.OrganizationServiceGetKubernetesResourceDetailError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/detail`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesResourceDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesResourceDetailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesResourceDetailRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesResourceDetailResponse` | `akuityOrganizationV1GetKubernetesResourceDetailResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-resource-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesResourceDetail1

- **Signature**: `organizationServiceGetKubernetesResourceDetail1(request: OrganizationService.OrganizationServiceGetKubernetesResourceDetail1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesResourceDetailResponse, OrganizationService.OrganizationServiceGetKubernetesResourceDetail1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/detail`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesResourceDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesResourceDetail1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesResourceDetail1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesResourceDetailResponse` | `akuityOrganizationV1GetKubernetesResourceDetailResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-resource-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesResourceDiff

- **Signature**: `organizationServiceGetKubernetesResourceDiff(request: OrganizationService.OrganizationServiceGetKubernetesResourceDiffRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesResourceDiffResponse, OrganizationService.OrganizationServiceGetKubernetesResourceDiffError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/diff`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesResourceDiffResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesResourceDiffError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesResourceDiffRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesResourceDiffResponse` | `akuityOrganizationV1GetKubernetesResourceDiffResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-resource-diff-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesResourceDiff1

- **Signature**: `organizationServiceGetKubernetesResourceDiff1(request: OrganizationService.OrganizationServiceGetKubernetesResourceDiff1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesResourceDiffResponse, OrganizationService.OrganizationServiceGetKubernetesResourceDiff1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/diff`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesResourceDiffResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesResourceDiff1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesResourceDiff1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesResourceDiffResponse` | `akuityOrganizationV1GetKubernetesResourceDiffResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-resource-diff-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesSummary

- **Signature**: `organizationServiceGetKubernetesSummary(request: OrganizationService.OrganizationServiceGetKubernetesSummaryRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesSummaryResponse, OrganizationService.OrganizationServiceGetKubernetesSummaryError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/summary`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesSummaryResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesSummaryRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesSummaryResponse` | `akuityOrganizationV1GetKubernetesSummaryResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-summary-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetKubernetesSummary1

- **Signature**: `organizationServiceGetKubernetesSummary1(request: OrganizationService.OrganizationServiceGetKubernetesSummary1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetKubernetesSummaryResponse, OrganizationService.OrganizationServiceGetKubernetesSummary1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/summary`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetKubernetesSummaryResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetKubernetesSummary1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetKubernetesSummary1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetKubernetesSummaryResponse` | `akuityOrganizationV1GetKubernetesSummaryResponseSchema` | `src/models/akuity-organization-v1-get-kubernetes-summary-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetNotificationConfig

- **Signature**: `organizationServiceGetNotificationConfig(request: OrganizationService.OrganizationServiceGetNotificationConfigRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetNotificationConfigResponse, OrganizationService.OrganizationServiceGetNotificationConfigError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/notification-configs/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetNotificationConfigResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetNotificationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetNotificationConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetNotificationConfigResponse` | `akuityOrganizationV1GetNotificationConfigResponseSchema` | `src/models/akuity-organization-v1-get-notification-config-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetNotificationDeliveryHistoryDetail

- **Signature**: `organizationServiceGetNotificationDeliveryHistoryDetail(request: OrganizationService.OrganizationServiceGetNotificationDeliveryHistoryDetailRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetNotificationDeliveryHistoryDetailResponse, OrganizationService.OrganizationServiceGetNotificationDeliveryHistoryDetailError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/notification-configs/{config_id}/delivery-history/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetNotificationDeliveryHistoryDetailResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetNotificationDeliveryHistoryDetailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetNotificationDeliveryHistoryDetailRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `configId` | `path` | `config_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetNotificationDeliveryHistoryDetailResponse` | `akuityOrganizationV1GetNotificationDeliveryHistoryDetailResponseSchema` | `src/models/akuity-organization-v1-get-notification-delivery-history-detail-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetOidcMap

- **Signature**: `organizationServiceGetOidcMap(request: OrganizationService.OrganizationServiceGetOidcMapRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetOidcMapResponse, OrganizationService.OrganizationServiceGetOidcMapError>`
- **Wire**: `GET /api/v1/organizations/{id}/oidc-map`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetOidcMapResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetOidcMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetOidcMapRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetOidcMapResponse` | `akuityOrganizationV1GetOidcMapResponseSchema` | `src/models/akuity-organization-v1-get-oidc-map-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetOrganization

- **Signature**: `organizationServiceGetOrganization(request: OrganizationService.OrganizationServiceGetOrganizationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetOrganizationResponse, OrganizationService.OrganizationServiceGetOrganizationError>`
- **Wire**: `GET /api/v1/organizations/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetOrganizationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetOrganizationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `idType` | `query` | `AkuityTypesIdV1Type` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesIdV1Type` | `akuityTypesIdV1TypeSchema` | `src/models/akuity-types-id-v1-type.ts` |
| `AkuityOrganizationV1GetOrganizationResponse` | `akuityOrganizationV1GetOrganizationResponseSchema` | `src/models/akuity-organization-v1-get-organization-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetOrganizationPermissions

- **Signature**: `organizationServiceGetOrganizationPermissions(request: OrganizationService.OrganizationServiceGetOrganizationPermissionsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetOrganizationPermissionsResponse, OrganizationService.OrganizationServiceGetOrganizationPermissionsError>`
- **Wire**: `GET /api/v1/organizations/{id}/permissions`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetOrganizationPermissionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetOrganizationPermissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetOrganizationPermissionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetOrganizationPermissionsResponse` | `akuityOrganizationV1GetOrganizationPermissionsResponseSchema` | `src/models/akuity-organization-v1-get-organization-permissions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetSsoConfiguration

- **Signature**: `organizationServiceGetSsoConfiguration(request: OrganizationService.OrganizationServiceGetSsoConfigurationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetSsoConfigurationResponse, OrganizationService.OrganizationServiceGetSsoConfigurationError>`
- **Wire**: `GET /api/v1/organizations/{id}/sso/configuration`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetSsoConfigurationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetSsoConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetSsoConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetSsoConfigurationResponse` | `akuityOrganizationV1GetSsoConfigurationResponseSchema` | `src/models/akuity-organization-v1-get-sso-configuration-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetTeam

- **Signature**: `organizationServiceGetTeam(request: OrganizationService.OrganizationServiceGetTeamRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetTeamResponse, OrganizationService.OrganizationServiceGetTeamError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/teams/{name}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetTeamResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetTeamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetTeamRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetTeamResponse` | `akuityOrganizationV1GetTeamResponseSchema` | `src/models/akuity-organization-v1-get-team-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetTeamMember

- **Signature**: `organizationServiceGetTeamMember(request: OrganizationService.OrganizationServiceGetTeamMemberRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetTeamMemberResponse, OrganizationService.OrganizationServiceGetTeamMemberError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/teams/{team_name}/members/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetTeamMemberResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetTeamMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetTeamMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `teamName` | `path` | `team_name` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetTeamMemberResponse` | `akuityOrganizationV1GetTeamMemberResponseSchema` | `src/models/akuity-organization-v1-get-team-member-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetTeamOidcMap

- **Signature**: `organizationServiceGetTeamOidcMap(request: OrganizationService.OrganizationServiceGetTeamOidcMapRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetTeamOidcMapResponse, OrganizationService.OrganizationServiceGetTeamOidcMapError>`
- **Wire**: `GET /api/v1/organizations/{organization_id}/teams-oidc-map`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetTeamOidcMapResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetTeamOidcMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetTeamOidcMapRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetTeamOidcMapResponse` | `akuityOrganizationV1GetTeamOidcMapResponseSchema` | `src/models/akuity-organization-v1-get-team-oidc-map-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetUserRoleInOrganization

- **Signature**: `organizationServiceGetUserRoleInOrganization(request: OrganizationService.OrganizationServiceGetUserRoleInOrganizationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetUserRoleInOrganizationResponse, OrganizationService.OrganizationServiceGetUserRoleInOrganizationError>`
- **Wire**: `GET /api/v1/organizations/{id}/role`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetUserRoleInOrganizationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetUserRoleInOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetUserRoleInOrganizationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetUserRoleInOrganizationResponse` | `akuityOrganizationV1GetUserRoleInOrganizationResponseSchema` | `src/models/akuity-organization-v1-get-user-role-in-organization-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetWorkspace

- **Signature**: `organizationServiceGetWorkspace(request: OrganizationService.OrganizationServiceGetWorkspaceRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetWorkspaceResponse, OrganizationService.OrganizationServiceGetWorkspaceError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetWorkspaceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetWorkspaceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetWorkspaceResponse` | `akuityOrganizationV1GetWorkspaceResponseSchema` | `src/models/akuity-organization-v1-get-workspace-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetWorkspaceCustomRole

- **Signature**: `organizationServiceGetWorkspaceCustomRole(request: OrganizationService.OrganizationServiceGetWorkspaceCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetWorkspaceCustomRoleResponse, OrganizationService.OrganizationServiceGetWorkspaceCustomRoleError>`
- **Wire**: `GET /api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetWorkspaceCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetWorkspaceCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetWorkspaceCustomRoleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetWorkspaceCustomRoleResponse` | `akuityOrganizationV1GetWorkspaceCustomRoleResponseSchema` | `src/models/akuity-organization-v1-get-workspace-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceGetWorkspaceMember

- **Signature**: `organizationServiceGetWorkspaceMember(request: OrganizationService.OrganizationServiceGetWorkspaceMemberRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1GetWorkspaceMemberResponse, OrganizationService.OrganizationServiceGetWorkspaceMemberError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1GetWorkspaceMemberResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceGetWorkspaceMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceGetWorkspaceMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1GetWorkspaceMemberResponse` | `akuityOrganizationV1GetWorkspaceMemberResponseSchema` | `src/models/akuity-organization-v1-get-workspace-member-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceInviteMembers

- **Signature**: `organizationServiceInviteMembers(request: OrganizationService.OrganizationServiceInviteMembersRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceInviteMembersError>`
- **Wire**: `POST /api/v1/organizations/{id}/members/invite`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceInviteMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceInviteMembersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1InviteMembersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1InviteMembersRequest` | `akuityOrganizationV1InviteMembersRequestSchema` | `src/models/akuity-organization-v1-invite-members-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceJoinOrganization

- **Signature**: `organizationServiceJoinOrganization(request: OrganizationService.OrganizationServiceJoinOrganizationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1JoinOrganizationResponse, OrganizationService.OrganizationServiceJoinOrganizationError>`
- **Wire**: `POST /api/v1/organizations/{id}/join`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1JoinOrganizationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceJoinOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceJoinOrganizationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1JoinOrganizationResponse` | `akuityOrganizationV1JoinOrganizationResponseSchema` | `src/models/akuity-organization-v1-join-organization-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAiConversationSuggestions

- **Signature**: `organizationServiceListAiConversationSuggestions(request: OrganizationService.OrganizationServiceListAiConversationSuggestionsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAiConversationSuggestionsResponse, OrganizationService.OrganizationServiceListAiConversationSuggestionsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/suggestions`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1ListAiConversationSuggestionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAiConversationSuggestionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListAiConversationSuggestionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1ListAiConversationSuggestionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListAiConversationSuggestionsRequest` | `akuityOrganizationV1ListAiConversationSuggestionsRequestSchema` | `src/models/akuity-organization-v1-list-ai-conversation-suggestions-request.ts` |
| `AkuityOrganizationV1ListAiConversationSuggestionsResponse` | `akuityOrganizationV1ListAiConversationSuggestionsResponseSchema` | `src/models/akuity-organization-v1-list-ai-conversation-suggestions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAiConversationSuggestions1

- **Signature**: `organizationServiceListAiConversationSuggestions1(request: OrganizationService.OrganizationServiceListAiConversationSuggestions1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAiConversationSuggestionsResponse, OrganizationService.OrganizationServiceListAiConversationSuggestions1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/suggestions`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1ListAiConversationSuggestionsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAiConversationSuggestions1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListAiConversationSuggestions1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1ListAiConversationSuggestionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListAiConversationSuggestionsRequest` | `akuityOrganizationV1ListAiConversationSuggestionsRequestSchema` | `src/models/akuity-organization-v1-list-ai-conversation-suggestions-request.ts` |
| `AkuityOrganizationV1ListAiConversationSuggestionsResponse` | `akuityOrganizationV1ListAiConversationSuggestionsResponseSchema` | `src/models/akuity-organization-v1-list-ai-conversation-suggestions-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAiConversations

- **Signature**: `organizationServiceListAiConversations(request: OrganizationService.OrganizationServiceListAiConversationsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAiConversationsResponse, OrganizationService.OrganizationServiceListAiConversationsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/ai/conversations`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListAiConversationsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAiConversationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListAiConversationsRequest` (17):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `incidentOnly` | `query` | — | `boolean` | no |
| `incidentStatus` | `query` | — | `AkuityOrganizationV1IncidentStatus` | no |
| `application` | `query` | — | `string` | no |
| `namespace` | `query` | — | `string` | no |
| `titleContains` | `query` | — | `string` | no |
| `offset` | `query` | — | `number` | no |
| `limit` | `query` | — | `number` | no |
| `clusterId` | `query` | — | `string` | no |
| `kargoProject` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |
| `scheduledTaskOnly` | `query` | — | `boolean` | no |
| `scheduledTaskStatus` | `query` | — | `AkuityOrganizationV1ScheduledTaskStatus` | no |
| `startTime` | `query` | — | `string` | no |
| `endTime` | `query` | — | `string` | no |
| `hasUserInteractions` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1IncidentStatus` | `akuityOrganizationV1IncidentStatusSchema` | `src/models/akuity-organization-v1-incident-status.ts` |
| `AkuityOrganizationV1ScheduledTaskStatus` | `akuityOrganizationV1ScheduledTaskStatusSchema` | `src/models/akuity-organization-v1-scheduled-task-status.ts` |
| `AkuityOrganizationV1ListAiConversationsResponse` | `akuityOrganizationV1ListAiConversationsResponseSchema` | `src/models/akuity-organization-v1-list-ai-conversations-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAiConversations1

- **Signature**: `organizationServiceListAiConversations1(request: OrganizationService.OrganizationServiceListAiConversations1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAiConversationsResponse, OrganizationService.OrganizationServiceListAiConversations1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListAiConversationsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAiConversations1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListAiConversations1Request` (17):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `incidentOnly` | `query` | — | `boolean` | no |
| `incidentStatus` | `query` | — | `AkuityOrganizationV1IncidentStatus` | no |
| `application` | `query` | — | `string` | no |
| `namespace` | `query` | — | `string` | no |
| `titleContains` | `query` | — | `string` | no |
| `offset` | `query` | — | `number` | no |
| `limit` | `query` | — | `number` | no |
| `clusterId` | `query` | — | `string` | no |
| `kargoProject` | `query` | — | `string` | no |
| `kargoInstanceId` | `query` | — | `string` | no |
| `scheduledTaskOnly` | `query` | — | `boolean` | no |
| `scheduledTaskStatus` | `query` | — | `AkuityOrganizationV1ScheduledTaskStatus` | no |
| `startTime` | `query` | — | `string` | no |
| `endTime` | `query` | — | `string` | no |
| `hasUserInteractions` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1IncidentStatus` | `akuityOrganizationV1IncidentStatusSchema` | `src/models/akuity-organization-v1-incident-status.ts` |
| `AkuityOrganizationV1ScheduledTaskStatus` | `akuityOrganizationV1ScheduledTaskStatusSchema` | `src/models/akuity-organization-v1-scheduled-task-status.ts` |
| `AkuityOrganizationV1ListAiConversationsResponse` | `akuityOrganizationV1ListAiConversationsResponseSchema` | `src/models/akuity-organization-v1-list-ai-conversations-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAiTools

- **Signature**: `organizationServiceListAiTools(request: OrganizationService.OrganizationServiceListAiToolsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAiToolsResponse, OrganizationService.OrganizationServiceListAiToolsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/ai/tools`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListAiToolsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAiToolsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListAiToolsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListAiToolsResponse` | `akuityOrganizationV1ListAiToolsResponseSchema` | `src/models/akuity-organization-v1-list-ai-tools-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAiTools1

- **Signature**: `organizationServiceListAiTools1(request: OrganizationService.OrganizationServiceListAiTools1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAiToolsResponse, OrganizationService.OrganizationServiceListAiTools1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/tools`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListAiToolsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAiTools1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListAiTools1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListAiToolsResponse` | `akuityOrganizationV1ListAiToolsResponseSchema` | `src/models/akuity-organization-v1-list-ai-tools-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListArgoCdApplications

- **Signature**: `organizationServiceListArgoCdApplications(request: OrganizationService.OrganizationServiceListArgoCdApplicationsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListArgoCdApplicationsResponse, OrganizationService.OrganizationServiceListArgoCdApplicationsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/applications`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListArgoCdApplicationsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListArgoCdApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListArgoCdApplicationsRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `filler` | `query` | — | `AkuityOrganizationV1ApplicationFiller` | no |
| `clusterLabelSelector` | `query` | — | `string` | no |
| `search` | `query` | — | `string` | no |
| `groupBy` | `query` | — | `AkuityOrganizationV1ApplicationGroupBy[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ApplicationFiller` | `akuityOrganizationV1ApplicationFillerSchema` | `src/models/akuity-organization-v1-application-filler.ts` |
| `AkuityOrganizationV1ApplicationGroupBy` | `akuityOrganizationV1ApplicationGroupBySchema` | `src/models/akuity-organization-v1-application-group-by.ts` |
| `AkuityOrganizationV1ListArgoCdApplicationsResponse` | `akuityOrganizationV1ListArgoCdApplicationsResponseSchema` | `src/models/akuity-organization-v1-list-argo-cd-applications-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListArgoCdApplications1

- **Signature**: `organizationServiceListArgoCdApplications1(request: OrganizationService.OrganizationServiceListArgoCdApplications1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListArgoCdApplicationsResponse, OrganizationService.OrganizationServiceListArgoCdApplications1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/applications`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListArgoCdApplicationsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListArgoCdApplications1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListArgoCdApplications1Request` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `filler` | `query` | — | `AkuityOrganizationV1ApplicationFiller` | no |
| `clusterLabelSelector` | `query` | — | `string` | no |
| `search` | `query` | — | `string` | no |
| `groupBy` | `query` | — | `AkuityOrganizationV1ApplicationGroupBy[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ApplicationFiller` | `akuityOrganizationV1ApplicationFillerSchema` | `src/models/akuity-organization-v1-application-filler.ts` |
| `AkuityOrganizationV1ApplicationGroupBy` | `akuityOrganizationV1ApplicationGroupBySchema` | `src/models/akuity-organization-v1-application-group-by.ts` |
| `AkuityOrganizationV1ListArgoCdApplicationsResponse` | `akuityOrganizationV1ListArgoCdApplicationsResponseSchema` | `src/models/akuity-organization-v1-list-argo-cd-applications-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListArgocdInstancesQuota

- **Signature**: `organizationServiceListArgocdInstancesQuota(request: OrganizationService.OrganizationServiceListArgocdInstancesQuotaRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListArgocdInstancesQuotaResponse, OrganizationService.OrganizationServiceListArgocdInstancesQuotaError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/instances/quota`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListArgocdInstancesQuotaResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListArgocdInstancesQuotaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListArgocdInstancesQuotaRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListArgocdInstancesQuotaResponse` | `akuityOrganizationV1ListArgocdInstancesQuotaResponseSchema` | `src/models/akuity-organization-v1-list-argocd-instances-quota-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAuditLogsArchives

- **Signature**: `organizationServiceListAuditLogsArchives(request: OrganizationService.OrganizationServiceListAuditLogsArchivesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAuditLogsArchivesResponse, OrganizationService.OrganizationServiceListAuditLogsArchivesError>`
- **Wire**: `GET /api/v1/organizations/{id}/audit-logs-archives`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListAuditLogsArchivesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAuditLogsArchivesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListAuditLogsArchivesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListAuditLogsArchivesResponse` | `akuityOrganizationV1ListAuditLogsArchivesResponseSchema` | `src/models/akuity-organization-v1-list-audit-logs-archives-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAuthenticatedUserOrganizations

- **Signature**: `organizationServiceListAuthenticatedUserOrganizations(options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAuthenticatedUserOrganizationsResponse, OrganizationService.OrganizationServiceListAuthenticatedUserOrganizationsError>`
- **Wire**: `GET /api/v1/organizations`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListAuthenticatedUserOrganizationsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAuthenticatedUserOrganizationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListAuthenticatedUserOrganizationsResponse` | `akuityOrganizationV1ListAuthenticatedUserOrganizationsResponseSchema` | `src/models/akuity-organization-v1-list-authenticated-user-organizations-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListAvailablePlans

- **Signature**: `organizationServiceListAvailablePlans(request?: OrganizationService.OrganizationServiceListAvailablePlansRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListAvailablePlansResponse, OrganizationService.OrganizationServiceListAvailablePlansError>`
- **Wire**: `GET /api/v1/billing/plans`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListAvailablePlansResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListAvailablePlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListAvailablePlansRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListAvailablePlansResponse` | `akuityOrganizationV1ListAvailablePlansResponseSchema` | `src/models/akuity-organization-v1-list-available-plans-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListCustomRoles

- **Signature**: `organizationServiceListCustomRoles(request: OrganizationService.OrganizationServiceListCustomRolesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListCustomRolesResponse, OrganizationService.OrganizationServiceListCustomRolesError>`
- **Wire**: `GET /api/v1/organizations/{organization_id}/custom-roles`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListCustomRolesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListCustomRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListCustomRolesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListCustomRolesResponse` | `akuityOrganizationV1ListCustomRolesResponseSchema` | `src/models/akuity-organization-v1-list-custom-roles-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKargoInstancesQuota

- **Signature**: `organizationServiceListKargoInstancesQuota(request: OrganizationService.OrganizationServiceListKargoInstancesQuotaRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKargoInstancesQuotaResponse, OrganizationService.OrganizationServiceListKargoInstancesQuotaError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/kargo-instances/quota`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKargoInstancesQuotaResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKargoInstancesQuotaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKargoInstancesQuotaRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKargoInstancesQuotaResponse` | `akuityOrganizationV1ListKargoInstancesQuotaResponseSchema` | `src/models/akuity-organization-v1-list-kargo-instances-quota-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesAuditLogs

- **Signature**: `organizationServiceListKubernetesAuditLogs(request: OrganizationService.OrganizationServiceListKubernetesAuditLogsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesAuditLogsResponse, OrganizationService.OrganizationServiceListKubernetesAuditLogsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/audit-logs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesAuditLogsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesAuditLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesAuditLogsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |
| `actorId` | `query` | — | `string[]` | no |
| `action` | `query` | — | `string[]` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesAuditLogsResponse` | `akuityOrganizationV1ListKubernetesAuditLogsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-audit-logs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesAuditLogs1

- **Signature**: `organizationServiceListKubernetesAuditLogs1(request: OrganizationService.OrganizationServiceListKubernetesAuditLogs1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesAuditLogsResponse, OrganizationService.OrganizationServiceListKubernetesAuditLogs1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/audit-logs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesAuditLogsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesAuditLogs1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesAuditLogs1Request` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterId` | `query` | — | `string` | no |
| `actorId` | `query` | — | `string[]` | no |
| `action` | `query` | — | `string[]` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesAuditLogsResponse` | `akuityOrganizationV1ListKubernetesAuditLogsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-audit-logs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesContainers

- **Signature**: `organizationServiceListKubernetesContainers(request: OrganizationService.OrganizationServiceListKubernetesContainersRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesContainersResponse, OrganizationService.OrganizationServiceListKubernetesContainersError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/containers`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesContainersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesContainersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesContainersRequest` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `podId` | `query` | — | `string` | no |
| `orderBy` | `query` | — | `string` | no |
| `image` | `query` | — | `string` | no |
| `imageTag` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `nameContains` | `query` | — | `string` | no |
| `status` | `query` | — | `AkuityOrganizationV1ContainerStatus` | no |
| `type` | `query` | — | `AkuityOrganizationV1ContainerType` | no |
| `imageDigest` | `query` | — | `string` | no |
| `namespace` | `query` | — | `string` | no |
| `podName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ContainerStatus` | `akuityOrganizationV1ContainerStatusSchema` | `src/models/akuity-organization-v1-container-status.ts` |
| `AkuityOrganizationV1ContainerType` | `akuityOrganizationV1ContainerTypeSchema` | `src/models/akuity-organization-v1-container-type.ts` |
| `AkuityOrganizationV1ListKubernetesContainersResponse` | `akuityOrganizationV1ListKubernetesContainersResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-containers-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesContainersToCsv

- **Signature**: `organizationServiceListKubernetesContainersToCsv(request: OrganizationService.OrganizationServiceListKubernetesContainersToCsvRequest, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesContainersToCsvError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/k8s/containers-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesContainersToCsvError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesContainersToCsvRequest` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `podId` | `query` | — | `string` | no |
| `orderBy` | `query` | — | `string` | no |
| `image` | `query` | — | `string` | no |
| `imageTag` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `nameContains` | `query` | — | `string` | no |
| `status` | `query` | — | `AkuityOrganizationV1ContainerStatus` | no |
| `type` | `query` | — | `AkuityOrganizationV1ContainerType` | no |
| `imageDigest` | `query` | — | `string` | no |
| `namespace` | `query` | — | `string` | no |
| `podName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ContainerStatus` | `akuityOrganizationV1ContainerStatusSchema` | `src/models/akuity-organization-v1-container-status.ts` |
| `AkuityOrganizationV1ContainerType` | `akuityOrganizationV1ContainerTypeSchema` | `src/models/akuity-organization-v1-container-type.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesContainersToCsv1

- **Signature**: `organizationServiceListKubernetesContainersToCsv1(request: OrganizationService.OrganizationServiceListKubernetesContainersToCsv1Request, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesContainersToCsv1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/containers-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesContainersToCsv1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesContainersToCsv1Request` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `podId` | `query` | — | `string` | no |
| `orderBy` | `query` | — | `string` | no |
| `image` | `query` | — | `string` | no |
| `imageTag` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `nameContains` | `query` | — | `string` | no |
| `status` | `query` | — | `AkuityOrganizationV1ContainerStatus` | no |
| `type` | `query` | — | `AkuityOrganizationV1ContainerType` | no |
| `imageDigest` | `query` | — | `string` | no |
| `namespace` | `query` | — | `string` | no |
| `podName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ContainerStatus` | `akuityOrganizationV1ContainerStatusSchema` | `src/models/akuity-organization-v1-container-status.ts` |
| `AkuityOrganizationV1ContainerType` | `akuityOrganizationV1ContainerTypeSchema` | `src/models/akuity-organization-v1-container-type.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesContainers1

- **Signature**: `organizationServiceListKubernetesContainers1(request: OrganizationService.OrganizationServiceListKubernetesContainers1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesContainersResponse, OrganizationService.OrganizationServiceListKubernetesContainers1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/containers`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesContainersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesContainers1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesContainers1Request` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `podId` | `query` | — | `string` | no |
| `orderBy` | `query` | — | `string` | no |
| `image` | `query` | — | `string` | no |
| `imageTag` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `nameContains` | `query` | — | `string` | no |
| `status` | `query` | — | `AkuityOrganizationV1ContainerStatus` | no |
| `type` | `query` | — | `AkuityOrganizationV1ContainerType` | no |
| `imageDigest` | `query` | — | `string` | no |
| `namespace` | `query` | — | `string` | no |
| `podName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ContainerStatus` | `akuityOrganizationV1ContainerStatusSchema` | `src/models/akuity-organization-v1-container-status.ts` |
| `AkuityOrganizationV1ContainerType` | `akuityOrganizationV1ContainerTypeSchema` | `src/models/akuity-organization-v1-container-type.ts` |
| `AkuityOrganizationV1ListKubernetesContainersResponse` | `akuityOrganizationV1ListKubernetesContainersResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-containers-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesDeprecatedApIs

- **Signature**: `organizationServiceListKubernetesDeprecatedApIs(request: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse, OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/deprecated-apis`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `orderBy` | `query` | — | `string` | no |
| `group` | `query` | — | `string` | no |
| `version` | `query` | — | `string` | no |
| `kind` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `apiVersionContains` | `query` | — | `string` | no |
| `severity` | `query` | — | `AkuityTypesK8SV1DeprecatedInfoSeverity` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesK8SV1DeprecatedInfoSeverity` | `akuityTypesK8Sv1DeprecatedInfoSeveritySchema` | `src/models/akuity-types-k8-sv1-deprecated-info-severity.ts` |
| `AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse` | `akuityOrganizationV1ListKubernetesDeprecatedApIsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-deprecated-ap-is-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesDeprecatedApIsToCsv

- **Signature**: `organizationServiceListKubernetesDeprecatedApIsToCsv(request: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsvRequest, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsvError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/k8s/deprecated-apis-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsvError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsvRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `orderBy` | `query` | — | `string` | no |
| `group` | `query` | — | `string` | no |
| `version` | `query` | — | `string` | no |
| `kind` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `apiVersionContains` | `query` | — | `string` | no |
| `severity` | `query` | — | `AkuityTypesK8SV1DeprecatedInfoSeverity` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesK8SV1DeprecatedInfoSeverity` | `akuityTypesK8Sv1DeprecatedInfoSeveritySchema` | `src/models/akuity-types-k8-sv1-deprecated-info-severity.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesDeprecatedApIsToCsv1

- **Signature**: `organizationServiceListKubernetesDeprecatedApIsToCsv1(request: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsv1Request, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsv1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/deprecated-apis-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsv1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsv1Request` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `orderBy` | `query` | — | `string` | no |
| `group` | `query` | — | `string` | no |
| `version` | `query` | — | `string` | no |
| `kind` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `apiVersionContains` | `query` | — | `string` | no |
| `severity` | `query` | — | `AkuityTypesK8SV1DeprecatedInfoSeverity` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesK8SV1DeprecatedInfoSeverity` | `akuityTypesK8Sv1DeprecatedInfoSeveritySchema` | `src/models/akuity-types-k8-sv1-deprecated-info-severity.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesDeprecatedApIs1

- **Signature**: `organizationServiceListKubernetesDeprecatedApIs1(request: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIs1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse, OrganizationService.OrganizationServiceListKubernetesDeprecatedApIs1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/deprecated-apis`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesDeprecatedApIs1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesDeprecatedApIs1Request` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `orderBy` | `query` | — | `string` | no |
| `group` | `query` | — | `string` | no |
| `version` | `query` | — | `string` | no |
| `kind` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `apiVersionContains` | `query` | — | `string` | no |
| `severity` | `query` | — | `AkuityTypesK8SV1DeprecatedInfoSeverity` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityTypesK8SV1DeprecatedInfoSeverity` | `akuityTypesK8Sv1DeprecatedInfoSeveritySchema` | `src/models/akuity-types-k8-sv1-deprecated-info-severity.ts` |
| `AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse` | `akuityOrganizationV1ListKubernetesDeprecatedApIsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-deprecated-ap-is-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesEnabledClusters

- **Signature**: `organizationServiceListKubernetesEnabledClusters(request: OrganizationService.OrganizationServiceListKubernetesEnabledClustersRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesEnabledClustersResponse, OrganizationService.OrganizationServiceListKubernetesEnabledClustersError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/clusters`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesEnabledClustersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesEnabledClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesEnabledClustersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `hasDeprecatedApis` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesEnabledClustersResponse` | `akuityOrganizationV1ListKubernetesEnabledClustersResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-enabled-clusters-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesEnabledClusters1

- **Signature**: `organizationServiceListKubernetesEnabledClusters1(request: OrganizationService.OrganizationServiceListKubernetesEnabledClusters1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesEnabledClustersResponse, OrganizationService.OrganizationServiceListKubernetesEnabledClusters1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/clusters`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesEnabledClustersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesEnabledClusters1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesEnabledClusters1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `hasDeprecatedApis` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesEnabledClustersResponse` | `akuityOrganizationV1ListKubernetesEnabledClustersResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-enabled-clusters-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesImages

- **Signature**: `organizationServiceListKubernetesImages(request: OrganizationService.OrganizationServiceListKubernetesImagesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesImagesResponse, OrganizationService.OrganizationServiceListKubernetesImagesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/images`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesImagesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesImagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesImagesRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `orderBy` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `nameContains` | `query` | — | `string` | no |
| `digest` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesImagesResponse` | `akuityOrganizationV1ListKubernetesImagesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-images-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesImagesToCsv

- **Signature**: `organizationServiceListKubernetesImagesToCsv(request: OrganizationService.OrganizationServiceListKubernetesImagesToCsvRequest, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesImagesToCsvError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/k8s/images-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesImagesToCsvError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesImagesToCsvRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `orderBy` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `nameContains` | `query` | — | `string` | no |
| `digest` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesImagesToCsv1

- **Signature**: `organizationServiceListKubernetesImagesToCsv1(request: OrganizationService.OrganizationServiceListKubernetesImagesToCsv1Request, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesImagesToCsv1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/images-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesImagesToCsv1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesImagesToCsv1Request` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `orderBy` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `nameContains` | `query` | — | `string` | no |
| `digest` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesImages1

- **Signature**: `organizationServiceListKubernetesImages1(request: OrganizationService.OrganizationServiceListKubernetesImages1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesImagesResponse, OrganizationService.OrganizationServiceListKubernetesImages1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/images`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesImagesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesImages1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesImages1Request` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `orderBy` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `nameContains` | `query` | — | `string` | no |
| `digest` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesImagesResponse` | `akuityOrganizationV1ListKubernetesImagesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-images-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesNamespaces

- **Signature**: `organizationServiceListKubernetesNamespaces(request: OrganizationService.OrganizationServiceListKubernetesNamespacesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesNamespacesResponse, OrganizationService.OrganizationServiceListKubernetesNamespacesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/namespaces`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesNamespacesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesNamespacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesNamespacesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `nodeName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesNamespacesResponse` | `akuityOrganizationV1ListKubernetesNamespacesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-namespaces-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesNamespacesDetails

- **Signature**: `organizationServiceListKubernetesNamespacesDetails(request: OrganizationService.OrganizationServiceListKubernetesNamespacesDetailsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse, OrganizationService.OrganizationServiceListKubernetesNamespacesDetailsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/namespaces-details`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesNamespacesDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesNamespacesDetailsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `groupBy` | `query` | — | `AkuityOrganizationV1NamespaceGroupBy[]` | no |
| `filler` | `query` | — | `AkuityOrganizationV1NamespaceFiller` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1NamespaceGroupBy` | `akuityOrganizationV1NamespaceGroupBySchema` | `src/models/akuity-organization-v1-namespace-group-by.ts` |
| `AkuityOrganizationV1NamespaceFiller` | `akuityOrganizationV1NamespaceFillerSchema` | `src/models/akuity-organization-v1-namespace-filler.ts` |
| `AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse` | `akuityOrganizationV1ListKubernetesNamespacesDetailsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-namespaces-details-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesNamespacesDetails1

- **Signature**: `organizationServiceListKubernetesNamespacesDetails1(request: OrganizationService.OrganizationServiceListKubernetesNamespacesDetails1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse, OrganizationService.OrganizationServiceListKubernetesNamespacesDetails1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/namespaces-details`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesNamespacesDetails1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesNamespacesDetails1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `groupBy` | `query` | — | `AkuityOrganizationV1NamespaceGroupBy[]` | no |
| `filler` | `query` | — | `AkuityOrganizationV1NamespaceFiller` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1NamespaceGroupBy` | `akuityOrganizationV1NamespaceGroupBySchema` | `src/models/akuity-organization-v1-namespace-group-by.ts` |
| `AkuityOrganizationV1NamespaceFiller` | `akuityOrganizationV1NamespaceFillerSchema` | `src/models/akuity-organization-v1-namespace-filler.ts` |
| `AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse` | `akuityOrganizationV1ListKubernetesNamespacesDetailsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-namespaces-details-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesNamespaces1

- **Signature**: `organizationServiceListKubernetesNamespaces1(request: OrganizationService.OrganizationServiceListKubernetesNamespaces1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesNamespacesResponse, OrganizationService.OrganizationServiceListKubernetesNamespaces1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/namespaces`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesNamespacesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesNamespaces1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesNamespaces1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `nodeName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesNamespacesResponse` | `akuityOrganizationV1ListKubernetesNamespacesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-namespaces-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesNodes

- **Signature**: `organizationServiceListKubernetesNodes(request: OrganizationService.OrganizationServiceListKubernetesNodesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesNodesResponse, OrganizationService.OrganizationServiceListKubernetesNodesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/nodes`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesNodesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesNodesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesNodesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `groupBy` | `query` | — | `AkuityOrganizationV1NodeGroupBy[]` | no |
| `filler` | `query` | — | `AkuityOrganizationV1NodeFiller` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1NodeGroupBy` | `akuityOrganizationV1NodeGroupBySchema` | `src/models/akuity-organization-v1-node-group-by.ts` |
| `AkuityOrganizationV1NodeFiller` | `akuityOrganizationV1NodeFillerSchema` | `src/models/akuity-organization-v1-node-filler.ts` |
| `AkuityOrganizationV1ListKubernetesNodesResponse` | `akuityOrganizationV1ListKubernetesNodesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-nodes-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesNodes1

- **Signature**: `organizationServiceListKubernetesNodes1(request: OrganizationService.OrganizationServiceListKubernetesNodes1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesNodesResponse, OrganizationService.OrganizationServiceListKubernetesNodes1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/nodes`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesNodesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesNodes1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesNodes1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `groupBy` | `query` | — | `AkuityOrganizationV1NodeGroupBy[]` | no |
| `filler` | `query` | — | `AkuityOrganizationV1NodeFiller` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1NodeGroupBy` | `akuityOrganizationV1NodeGroupBySchema` | `src/models/akuity-organization-v1-node-group-by.ts` |
| `AkuityOrganizationV1NodeFiller` | `akuityOrganizationV1NodeFillerSchema` | `src/models/akuity-organization-v1-node-filler.ts` |
| `AkuityOrganizationV1ListKubernetesNodesResponse` | `akuityOrganizationV1ListKubernetesNodesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-nodes-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesPods

- **Signature**: `organizationServiceListKubernetesPods(request: OrganizationService.OrganizationServiceListKubernetesPodsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesPodsResponse, OrganizationService.OrganizationServiceListKubernetesPodsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/pods`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesPodsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesPodsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesPodsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `groupBy` | `query` | — | `AkuityOrganizationV1PodGroupBy[]` | no |
| `filler` | `query` | — | `AkuityOrganizationV1PodFiller` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1PodGroupBy` | `akuityOrganizationV1PodGroupBySchema` | `src/models/akuity-organization-v1-pod-group-by.ts` |
| `AkuityOrganizationV1PodFiller` | `akuityOrganizationV1PodFillerSchema` | `src/models/akuity-organization-v1-pod-filler.ts` |
| `AkuityOrganizationV1ListKubernetesPodsResponse` | `akuityOrganizationV1ListKubernetesPodsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-pods-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesPods1

- **Signature**: `organizationServiceListKubernetesPods1(request: OrganizationService.OrganizationServiceListKubernetesPods1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesPodsResponse, OrganizationService.OrganizationServiceListKubernetesPods1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/pods`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesPodsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesPods1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesPods1Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `groupBy` | `query` | — | `AkuityOrganizationV1PodGroupBy[]` | no |
| `filler` | `query` | — | `AkuityOrganizationV1PodFiller` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1PodGroupBy` | `akuityOrganizationV1PodGroupBySchema` | `src/models/akuity-organization-v1-pod-group-by.ts` |
| `AkuityOrganizationV1PodFiller` | `akuityOrganizationV1PodFillerSchema` | `src/models/akuity-organization-v1-pod-filler.ts` |
| `AkuityOrganizationV1ListKubernetesPodsResponse` | `akuityOrganizationV1ListKubernetesPodsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-pods-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesResourceTypes

- **Signature**: `organizationServiceListKubernetesResourceTypes(request: OrganizationService.OrganizationServiceListKubernetesResourceTypesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesResourceTypesResponse, OrganizationService.OrganizationServiceListKubernetesResourceTypesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/resource-types`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesResourceTypesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesResourceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesResourceTypesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesResourceTypesResponse` | `akuityOrganizationV1ListKubernetesResourceTypesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-resource-types-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesResourceTypes1

- **Signature**: `organizationServiceListKubernetesResourceTypes1(request: OrganizationService.OrganizationServiceListKubernetesResourceTypes1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesResourceTypesResponse, OrganizationService.OrganizationServiceListKubernetesResourceTypes1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resource-types`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesResourceTypesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesResourceTypes1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesResourceTypes1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesResourceTypesResponse` | `akuityOrganizationV1ListKubernetesResourceTypesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-resource-types-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesResources

- **Signature**: `organizationServiceListKubernetesResources(request: OrganizationService.OrganizationServiceListKubernetesResourcesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesResourcesResponse, OrganizationService.OrganizationServiceListKubernetesResourcesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/resources`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesResourcesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesResourcesRequest` (22):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `namespaces` | `query` | — | `string[]` | no |
| `kind` | `query` | — | `string` | no |
| `group` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `ownerId` | `query` | — | `string` | no |
| `nameContains` | `query` | — | `string` | no |
| `orderBy` | `query` | — | `string` | no |
| `version` | `query` | — | `string` | no |
| `where` | `query` | — | `string` | no |
| `hasDeletionTimestamp` | `query` | — | `boolean` | no |
| `treeView` | `query` | — | `boolean` | no |
| `name` | `query` | — | `string` | no |
| `treeViewNameContains` | `query` | — | `string` | no |
| `treeViewResourceKinds` | `query` | — | `string[]` | no |
| `treeViewHealthStatuses` | `query` | — | `AkuityOrganizationV1HealthStatus[]` | no |
| `healthStatuses` | `query` | — | `AkuityOrganizationV1HealthStatus[]` | no |
| `labels` | `query` | — | `string[]` | no |
| `annotations` | `query` | — | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1HealthStatus` | `akuityOrganizationV1HealthStatusSchema` | `src/models/akuity-organization-v1-health-status.ts` |
| `AkuityOrganizationV1ListKubernetesResourcesResponse` | `akuityOrganizationV1ListKubernetesResourcesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-resources-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesResourcesToCsv

- **Signature**: `organizationServiceListKubernetesResourcesToCsv(request: OrganizationService.OrganizationServiceListKubernetesResourcesToCsvRequest, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesResourcesToCsvError>`
- **Wire**: `GET /api/v1/stream/orgs/{organization_id}/k8s/resources-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesResourcesToCsvError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesResourcesToCsvRequest` (22):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `namespaces` | `query` | — | `string[]` | no |
| `kind` | `query` | — | `string` | no |
| `group` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `ownerId` | `query` | — | `string` | no |
| `nameContains` | `query` | — | `string` | no |
| `orderBy` | `query` | — | `string` | no |
| `version` | `query` | — | `string` | no |
| `where` | `query` | — | `string` | no |
| `hasDeletionTimestamp` | `query` | — | `boolean` | no |
| `treeView` | `query` | — | `boolean` | no |
| `name` | `query` | — | `string` | no |
| `treeViewNameContains` | `query` | — | `string` | no |
| `treeViewResourceKinds` | `query` | — | `string[]` | no |
| `treeViewHealthStatuses` | `query` | — | `AkuityOrganizationV1HealthStatus[]` | no |
| `healthStatuses` | `query` | — | `AkuityOrganizationV1HealthStatus[]` | no |
| `labels` | `query` | — | `string[]` | no |
| `annotations` | `query` | — | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1HealthStatus` | `akuityOrganizationV1HealthStatusSchema` | `src/models/akuity-organization-v1-health-status.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesResourcesToCsv1

- **Signature**: `organizationServiceListKubernetesResourcesToCsv1(request: OrganizationService.OrganizationServiceListKubernetesResourcesToCsv1Request, options?: RequestOptions): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesResourcesToCsv1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/resources-csv`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesResourcesToCsv1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesResourcesToCsv1Request` (22):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `namespaces` | `query` | — | `string[]` | no |
| `kind` | `query` | — | `string` | no |
| `group` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `ownerId` | `query` | — | `string` | no |
| `nameContains` | `query` | — | `string` | no |
| `orderBy` | `query` | — | `string` | no |
| `version` | `query` | — | `string` | no |
| `where` | `query` | — | `string` | no |
| `hasDeletionTimestamp` | `query` | — | `boolean` | no |
| `treeView` | `query` | — | `boolean` | no |
| `name` | `query` | — | `string` | no |
| `treeViewNameContains` | `query` | — | `string` | no |
| `treeViewResourceKinds` | `query` | — | `string[]` | no |
| `treeViewHealthStatuses` | `query` | — | `AkuityOrganizationV1HealthStatus[]` | no |
| `healthStatuses` | `query` | — | `AkuityOrganizationV1HealthStatus[]` | no |
| `labels` | `query` | — | `string[]` | no |
| `annotations` | `query` | — | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1HealthStatus` | `akuityOrganizationV1HealthStatusSchema` | `src/models/akuity-organization-v1-health-status.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesResources1

- **Signature**: `organizationServiceListKubernetesResources1(request: OrganizationService.OrganizationServiceListKubernetesResources1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesResourcesResponse, OrganizationService.OrganizationServiceListKubernetesResources1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesResourcesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesResources1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesResources1Request` (22):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `namespaces` | `query` | — | `string[]` | no |
| `kind` | `query` | — | `string` | no |
| `group` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `ownerId` | `query` | — | `string` | no |
| `nameContains` | `query` | — | `string` | no |
| `orderBy` | `query` | — | `string` | no |
| `version` | `query` | — | `string` | no |
| `where` | `query` | — | `string` | no |
| `hasDeletionTimestamp` | `query` | — | `boolean` | no |
| `treeView` | `query` | — | `boolean` | no |
| `name` | `query` | — | `string` | no |
| `treeViewNameContains` | `query` | — | `string` | no |
| `treeViewResourceKinds` | `query` | — | `string[]` | no |
| `treeViewHealthStatuses` | `query` | — | `AkuityOrganizationV1HealthStatus[]` | no |
| `healthStatuses` | `query` | — | `AkuityOrganizationV1HealthStatus[]` | no |
| `labels` | `query` | — | `string[]` | no |
| `annotations` | `query` | — | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1HealthStatus` | `akuityOrganizationV1HealthStatusSchema` | `src/models/akuity-organization-v1-health-status.ts` |
| `AkuityOrganizationV1ListKubernetesResourcesResponse` | `akuityOrganizationV1ListKubernetesResourcesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-resources-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesTimelineEvents

- **Signature**: `organizationServiceListKubernetesTimelineEvents(request: OrganizationService.OrganizationServiceListKubernetesTimelineEventsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesTimelineEventsResponse, OrganizationService.OrganizationServiceListKubernetesTimelineEventsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/timeline-events`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesTimelineEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesTimelineEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesTimelineEventsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `namespaces` | `query` | — | `string[]` | no |
| `timelineResourceIds` | `query` | — | `string[]` | no |
| `applicationNames` | `query` | — | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesTimelineEventsResponse` | `akuityOrganizationV1ListKubernetesTimelineEventsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-timeline-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesTimelineEvents1

- **Signature**: `organizationServiceListKubernetesTimelineEvents1(request: OrganizationService.OrganizationServiceListKubernetesTimelineEvents1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesTimelineEventsResponse, OrganizationService.OrganizationServiceListKubernetesTimelineEvents1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/timeline-events`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesTimelineEventsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesTimelineEvents1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesTimelineEvents1Request` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `namespaces` | `query` | — | `string[]` | no |
| `timelineResourceIds` | `query` | — | `string[]` | no |
| `applicationNames` | `query` | — | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesTimelineEventsResponse` | `akuityOrganizationV1ListKubernetesTimelineEventsResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-timeline-events-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesTimelineResources

- **Signature**: `organizationServiceListKubernetesTimelineResources(request: OrganizationService.OrganizationServiceListKubernetesTimelineResourcesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesTimelineResourcesResponse, OrganizationService.OrganizationServiceListKubernetesTimelineResourcesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/timeline-resources`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesTimelineResourcesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesTimelineResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesTimelineResourcesRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `namespaces` | `query` | — | `string[]` | no |
| `group` | `query` | — | `string` | no |
| `kind` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesTimelineResourcesResponse` | `akuityOrganizationV1ListKubernetesTimelineResourcesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-timeline-resources-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListKubernetesTimelineResources1

- **Signature**: `organizationServiceListKubernetesTimelineResources1(request: OrganizationService.OrganizationServiceListKubernetesTimelineResources1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListKubernetesTimelineResourcesResponse, OrganizationService.OrganizationServiceListKubernetesTimelineResources1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/timeline-resources`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListKubernetesTimelineResourcesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListKubernetesTimelineResources1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListKubernetesTimelineResources1Request` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `clusterIds` | `query` | — | `string[]` | no |
| `namespaces` | `query` | — | `string[]` | no |
| `group` | `query` | — | `string` | no |
| `kind` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListKubernetesTimelineResourcesResponse` | `akuityOrganizationV1ListKubernetesTimelineResourcesResponseSchema` | `src/models/akuity-organization-v1-list-kubernetes-timeline-resources-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListNotificationConfigs

- **Signature**: `organizationServiceListNotificationConfigs(request: OrganizationService.OrganizationServiceListNotificationConfigsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListNotificationConfigsResponse, OrganizationService.OrganizationServiceListNotificationConfigsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/notification-configs`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListNotificationConfigsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListNotificationConfigsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListNotificationConfigsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `offset` | `query` | — | `string` | no |
| `deliveryMethods` | `query` | — | `AkuityOrganizationV1DeliveryMethod[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1DeliveryMethod` | `akuityOrganizationV1DeliveryMethodSchema` | `src/models/akuity-organization-v1-delivery-method.ts` |
| `AkuityOrganizationV1ListNotificationConfigsResponse` | `akuityOrganizationV1ListNotificationConfigsResponseSchema` | `src/models/akuity-organization-v1-list-notification-configs-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListNotificationDeliveryHistory

- **Signature**: `organizationServiceListNotificationDeliveryHistory(request: OrganizationService.OrganizationServiceListNotificationDeliveryHistoryRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListNotificationDeliveryHistoryResponse, OrganizationService.OrganizationServiceListNotificationDeliveryHistoryError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/notification-configs/{id}/delivery-history`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListNotificationDeliveryHistoryResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListNotificationDeliveryHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListNotificationDeliveryHistoryRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `offset` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListNotificationDeliveryHistoryResponse` | `akuityOrganizationV1ListNotificationDeliveryHistoryResponseSchema` | `src/models/akuity-organization-v1-list-notification-delivery-history-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListOrganizationApiKeys

- **Signature**: `organizationServiceListOrganizationApiKeys(request: OrganizationService.OrganizationServiceListOrganizationApiKeysRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListOrganizationApiKeysResponse, OrganizationService.OrganizationServiceListOrganizationApiKeysError>`
- **Wire**: `GET /api/v1/organizations/{id}/apikeys`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListOrganizationApiKeysResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListOrganizationApiKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListOrganizationApiKeysRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListOrganizationApiKeysResponse` | `akuityOrganizationV1ListOrganizationApiKeysResponseSchema` | `src/models/akuity-organization-v1-list-organization-api-keys-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListOrganizationDomains

- **Signature**: `organizationServiceListOrganizationDomains(request: OrganizationService.OrganizationServiceListOrganizationDomainsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListOrganizationDomainsResponse, OrganizationService.OrganizationServiceListOrganizationDomainsError>`
- **Wire**: `GET /api/v1/organizations/{organization_id}/domains`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListOrganizationDomainsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListOrganizationDomainsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListOrganizationDomainsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListOrganizationDomainsResponse` | `akuityOrganizationV1ListOrganizationDomainsResponseSchema` | `src/models/akuity-organization-v1-list-organization-domains-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListOrganizationInvitees

- **Signature**: `organizationServiceListOrganizationInvitees(request: OrganizationService.OrganizationServiceListOrganizationInviteesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListOrganizationInviteesResponse, OrganizationService.OrganizationServiceListOrganizationInviteesError>`
- **Wire**: `GET /api/v1/organizations/{id}/invitees`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListOrganizationInviteesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListOrganizationInviteesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListOrganizationInviteesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListOrganizationInviteesResponse` | `akuityOrganizationV1ListOrganizationInviteesResponseSchema` | `src/models/akuity-organization-v1-list-organization-invitees-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListOrganizationMembers

- **Signature**: `organizationServiceListOrganizationMembers(request: OrganizationService.OrganizationServiceListOrganizationMembersRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListOrganizationMembersResponse, OrganizationService.OrganizationServiceListOrganizationMembersError>`
- **Wire**: `GET /api/v1/organizations/{id}/members`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListOrganizationMembersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListOrganizationMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListOrganizationMembersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListOrganizationMembersResponse` | `akuityOrganizationV1ListOrganizationMembersResponseSchema` | `src/models/akuity-organization-v1-list-organization-members-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListTeamMembers

- **Signature**: `organizationServiceListTeamMembers(request: OrganizationService.OrganizationServiceListTeamMembersRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListTeamMembersResponse, OrganizationService.OrganizationServiceListTeamMembersError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/teams/{team_name}/members`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListTeamMembersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListTeamMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListTeamMembersRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `teamName` | `path` | `team_name` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `offset` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListTeamMembersResponse` | `akuityOrganizationV1ListTeamMembersResponseSchema` | `src/models/akuity-organization-v1-list-team-members-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListTeams

- **Signature**: `organizationServiceListTeams(request: OrganizationService.OrganizationServiceListTeamsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListTeamsResponse, OrganizationService.OrganizationServiceListTeamsError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/teams`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListTeamsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListTeamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListTeamsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `limit` | `query` | — | `string` | no |
| `offset` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListTeamsResponse` | `akuityOrganizationV1ListTeamsResponseSchema` | `src/models/akuity-organization-v1-list-teams-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListUsersMfaStatus

- **Signature**: `organizationServiceListUsersMfaStatus(request: OrganizationService.OrganizationServiceListUsersMfaStatusRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListUsersMfaStatusResponse, OrganizationService.OrganizationServiceListUsersMfaStatusError>`
- **Wire**: `GET /api/v1/organizations/{organization_id}/users-mfa-status`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListUsersMfaStatusResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListUsersMfaStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListUsersMfaStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListUsersMfaStatusResponse` | `akuityOrganizationV1ListUsersMfaStatusResponseSchema` | `src/models/akuity-organization-v1-list-users-mfa-status-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListWorkspaceApiKeys

- **Signature**: `organizationServiceListWorkspaceApiKeys(request: OrganizationService.OrganizationServiceListWorkspaceApiKeysRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListWorkspaceApiKeysResponse, OrganizationService.OrganizationServiceListWorkspaceApiKeysError>`
- **Wire**: `GET /api/v1/organizations/{id}/workspaces/{workspace_id}/apikeys`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListWorkspaceApiKeysResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListWorkspaceApiKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListWorkspaceApiKeysRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListWorkspaceApiKeysResponse` | `akuityOrganizationV1ListWorkspaceApiKeysResponseSchema` | `src/models/akuity-organization-v1-list-workspace-api-keys-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListWorkspaceCustomRoles

- **Signature**: `organizationServiceListWorkspaceCustomRoles(request: OrganizationService.OrganizationServiceListWorkspaceCustomRolesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListWorkspaceCustomRolesResponse, OrganizationService.OrganizationServiceListWorkspaceCustomRolesError>`
- **Wire**: `GET /api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListWorkspaceCustomRolesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListWorkspaceCustomRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListWorkspaceCustomRolesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListWorkspaceCustomRolesResponse` | `akuityOrganizationV1ListWorkspaceCustomRolesResponseSchema` | `src/models/akuity-organization-v1-list-workspace-custom-roles-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListWorkspaceMembers

- **Signature**: `organizationServiceListWorkspaceMembers(request: OrganizationService.OrganizationServiceListWorkspaceMembersRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListWorkspaceMembersResponse, OrganizationService.OrganizationServiceListWorkspaceMembersError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListWorkspaceMembersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListWorkspaceMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListWorkspaceMembersRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListWorkspaceMembersResponse` | `akuityOrganizationV1ListWorkspaceMembersResponseSchema` | `src/models/akuity-organization-v1-list-workspace-members-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceListWorkspaces

- **Signature**: `organizationServiceListWorkspaces(request: OrganizationService.OrganizationServiceListWorkspacesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ListWorkspacesResponse, OrganizationService.OrganizationServiceListWorkspacesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/workspaces`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1ListWorkspacesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceListWorkspacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceListWorkspacesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ListWorkspacesResponse` | `akuityOrganizationV1ListWorkspacesResponseSchema` | `src/models/akuity-organization-v1-list-workspaces-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServicePingNotificationConfig

- **Signature**: `organizationServicePingNotificationConfig(request: OrganizationService.OrganizationServicePingNotificationConfigRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServicePingNotificationConfigError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/notification-configs/{id}/ping`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServicePingNotificationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServicePingNotificationConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1PingNotificationConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1PingNotificationConfigRequest` | `akuityOrganizationV1PingNotificationConfigRequestSchema` | `src/models/akuity-organization-v1-ping-notification-config-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceRedeliverNotification

- **Signature**: `organizationServiceRedeliverNotification(request: OrganizationService.OrganizationServiceRedeliverNotificationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRedeliverNotificationError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/notification-configs/{config_id}/notifications/{id}/redeliver`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceRedeliverNotificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceRedeliverNotificationRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `configId` | `path` | `config_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1RedeliverNotificationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1RedeliverNotificationRequest` | `akuityOrganizationV1RedeliverNotificationRequestSchema` | `src/models/akuity-organization-v1-redeliver-notification-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceRejectOrganization

- **Signature**: `organizationServiceRejectOrganization(request: OrganizationService.OrganizationServiceRejectOrganizationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRejectOrganizationError>`
- **Wire**: `POST /api/v1/organizations/{id}/reject`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceRejectOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceRejectOrganizationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceRemoveOrganizationMember

- **Signature**: `organizationServiceRemoveOrganizationMember(request: OrganizationService.OrganizationServiceRemoveOrganizationMemberRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRemoveOrganizationMemberError>`
- **Wire**: `DELETE /api/v1/organizations/{id}/members/{member_id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceRemoveOrganizationMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceRemoveOrganizationMemberRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `memberId` | `path` | `member_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceRemoveTeamMember

- **Signature**: `organizationServiceRemoveTeamMember(request: OrganizationService.OrganizationServiceRemoveTeamMemberRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRemoveTeamMemberError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/teams/{team_name}/members/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceRemoveTeamMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceRemoveTeamMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `teamName` | `path` | `team_name` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceRemoveWorkspaceMember

- **Signature**: `organizationServiceRemoveWorkspaceMember(request: OrganizationService.OrganizationServiceRemoveWorkspaceMemberRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRemoveWorkspaceMemberError>`
- **Wire**: `DELETE /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members/{id}`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceRemoveWorkspaceMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceRemoveWorkspaceMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceRequestMfaReset

- **Signature**: `organizationServiceRequestMfaReset(request: OrganizationService.OrganizationServiceRequestMfaResetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRequestMfaResetError>`
- **Wire**: `POST /api/v1/organizations/{organization_id}/users/{email}/mfa/reset`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceRequestMfaResetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceRequestMfaResetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `email` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1RequestMfaResetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1RequestMfaResetRequest` | `akuityOrganizationV1RequestMfaResetRequestSchema` | `src/models/akuity-organization-v1-request-mfa-reset-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceResolveIncidents

- **Signature**: `organizationServiceResolveIncidents(request: OrganizationService.OrganizationServiceResolveIncidentsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceResolveIncidentsError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/ai/incidents/resolve`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceResolveIncidentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceResolveIncidentsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1ResolveIncidentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ResolveIncidentsRequest` | `akuityOrganizationV1ResolveIncidentsRequestSchema` | `src/models/akuity-organization-v1-resolve-incidents-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceResolveIncidents1

- **Signature**: `organizationServiceResolveIncidents1(request: OrganizationService.OrganizationServiceResolveIncidents1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceResolveIncidents1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/incidents/resolve`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceResolveIncidents1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceResolveIncidents1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1ResolveIncidentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ResolveIncidentsRequest` | `akuityOrganizationV1ResolveIncidentsRequestSchema` | `src/models/akuity-organization-v1-resolve-incidents-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceResolveKubernetesAssistantConversation

- **Signature**: `organizationServiceResolveKubernetesAssistantConversation(request: OrganizationService.OrganizationServiceResolveKubernetesAssistantConversationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse, OrganizationService.OrganizationServiceResolveKubernetesAssistantConversationError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/resolve-assistant-conversation`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceResolveKubernetesAssistantConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceResolveKubernetesAssistantConversationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest` | `akuityOrganizationV1ResolveKubernetesAssistantConversationRequestSchema` | `src/models/akuity-organization-v1-resolve-kubernetes-assistant-conversation-request.ts` |
| `AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse` | `akuityOrganizationV1ResolveKubernetesAssistantConversationResponseSchema` | `src/models/akuity-organization-v1-resolve-kubernetes-assistant-conversation-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceResolveKubernetesAssistantConversation1

- **Signature**: `organizationServiceResolveKubernetesAssistantConversation1(request: OrganizationService.OrganizationServiceResolveKubernetesAssistantConversation1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse, OrganizationService.OrganizationServiceResolveKubernetesAssistantConversation1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/resolve-assistant-conversation`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceResolveKubernetesAssistantConversation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceResolveKubernetesAssistantConversation1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest` | `akuityOrganizationV1ResolveKubernetesAssistantConversationRequestSchema` | `src/models/akuity-organization-v1-resolve-kubernetes-assistant-conversation-request.ts` |
| `AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse` | `akuityOrganizationV1ResolveKubernetesAssistantConversationResponseSchema` | `src/models/akuity-organization-v1-resolve-kubernetes-assistant-conversation-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceSetAiToolApprovalStatus

- **Signature**: `organizationServiceSetAiToolApprovalStatus(request: OrganizationService.OrganizationServiceSetAiToolApprovalStatusRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceSetAiToolApprovalStatusError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/tools/{tool_call_id}/approval-status`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceSetAiToolApprovalStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceSetAiToolApprovalStatusRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `toolCallId` | `path` | `tool_call_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1SetAiToolApprovalStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1SetAiToolApprovalStatusRequest` | `akuityOrganizationV1SetAiToolApprovalStatusRequestSchema` | `src/models/akuity-organization-v1-set-ai-tool-approval-status-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceSetAiToolApprovalStatus1

- **Signature**: `organizationServiceSetAiToolApprovalStatus1(request: OrganizationService.OrganizationServiceSetAiToolApprovalStatus1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceSetAiToolApprovalStatus1Error>`
- **Wire**: `PUT /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/tools/{tool_call_id}/approval-status`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceSetAiToolApprovalStatus1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceSetAiToolApprovalStatus1Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `toolCallId` | `path` | `tool_call_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1SetAiToolApprovalStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1SetAiToolApprovalStatusRequest` | `akuityOrganizationV1SetAiToolApprovalStatusRequestSchema` | `src/models/akuity-organization-v1-set-ai-tool-approval-status-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceShareAiConversation

- **Signature**: `organizationServiceShareAiConversation(request: OrganizationService.OrganizationServiceShareAiConversationRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ShareAiConversationResponse, OrganizationService.OrganizationServiceShareAiConversationError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/ai/conversations/{id}/share`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1ShareAiConversationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceShareAiConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceShareAiConversationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1ShareAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ShareAiConversationRequest` | `akuityOrganizationV1ShareAiConversationRequestSchema` | `src/models/akuity-organization-v1-share-ai-conversation-request.ts` |
| `AkuityOrganizationV1ShareAiConversationResponse` | `akuityOrganizationV1ShareAiConversationResponseSchema` | `src/models/akuity-organization-v1-share-ai-conversation-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceShareAiConversation1

- **Signature**: `organizationServiceShareAiConversation1(request: OrganizationService.OrganizationServiceShareAiConversation1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1ShareAiConversationResponse, OrganizationService.OrganizationServiceShareAiConversation1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}/share`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1ShareAiConversationResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceShareAiConversation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceShareAiConversation1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1ShareAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1ShareAiConversationRequest` | `akuityOrganizationV1ShareAiConversationRequestSchema` | `src/models/akuity-organization-v1-share-ai-conversation-request.ts` |
| `AkuityOrganizationV1ShareAiConversationResponse` | `akuityOrganizationV1ShareAiConversationResponseSchema` | `src/models/akuity-organization-v1-share-ai-conversation-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceSpotlightSearchKubernetesResources

- **Signature**: `organizationServiceSpotlightSearchKubernetesResources(request: OrganizationService.OrganizationServiceSpotlightSearchKubernetesResourcesRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse, OrganizationService.OrganizationServiceSpotlightSearchKubernetesResourcesError>`
- **Wire**: `GET /api/v1/orgs/{organization_id}/k8s/spotlight-search`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceSpotlightSearchKubernetesResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceSpotlightSearchKubernetesResourcesRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `query` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `aiSearch` | `query` | — | `boolean` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse` | `akuityOrganizationV1SpotlightSearchKubernetesResourcesResponseSchema` | `src/models/akuity-organization-v1-spotlight-search-kubernetes-resources-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceSpotlightSearchKubernetesResources1

- **Signature**: `organizationServiceSpotlightSearchKubernetesResources1(request: OrganizationService.OrganizationServiceSpotlightSearchKubernetesResources1Request, options?: RequestOptions): ApiPromise<AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse, OrganizationService.OrganizationServiceSpotlightSearchKubernetesResources1Error>`
- **Wire**: `GET /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/spotlight-search`
- **Auth**: `basicAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceSpotlightSearchKubernetesResources1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceSpotlightSearchKubernetesResources1Request` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `instanceId` | `query` | — | `string` | no |
| `query` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `offset` | `query` | — | `number` | no |
| `aiSearch` | `query` | — | `boolean` | no |
| `kargoInstanceId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse` | `akuityOrganizationV1SpotlightSearchKubernetesResourcesResponseSchema` | `src/models/akuity-organization-v1-spotlight-search-kubernetes-resources-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceSuspendAiConversation

- **Signature**: `organizationServiceSuspendAiConversation(request: OrganizationService.OrganizationServiceSuspendAiConversationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceSuspendAiConversationError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/ai/conversations/{id}/suspend`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceSuspendAiConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceSuspendAiConversationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1SuspendAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1SuspendAiConversationRequest` | `akuityOrganizationV1SuspendAiConversationRequestSchema` | `src/models/akuity-organization-v1-suspend-ai-conversation-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceSuspendAiConversation1

- **Signature**: `organizationServiceSuspendAiConversation1(request: OrganizationService.OrganizationServiceSuspendAiConversation1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceSuspendAiConversation1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}/suspend`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceSuspendAiConversation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceSuspendAiConversation1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1SuspendAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1SuspendAiConversationRequest` | `akuityOrganizationV1SuspendAiConversationRequestSchema` | `src/models/akuity-organization-v1-suspend-ai-conversation-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUninviteOrganizationMember

- **Signature**: `organizationServiceUninviteOrganizationMember(request: OrganizationService.OrganizationServiceUninviteOrganizationMemberRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUninviteOrganizationMemberError>`
- **Wire**: `POST /api/v1/organizations/{id}/members/uninvite`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUninviteOrganizationMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUninviteOrganizationMemberRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1UninviteOrganizationMemberRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UninviteOrganizationMemberRequest` | `akuityOrganizationV1UninviteOrganizationMemberRequestSchema` | `src/models/akuity-organization-v1-uninvite-organization-member-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUnshareAiConversation

- **Signature**: `organizationServiceUnshareAiConversation(request: OrganizationService.OrganizationServiceUnshareAiConversationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUnshareAiConversationError>`
- **Wire**: `POST /api/v1/orgs/{organization_id}/ai/conversations/{id}/unshare`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUnshareAiConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUnshareAiConversationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UnshareAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UnshareAiConversationRequest` | `akuityOrganizationV1UnshareAiConversationRequestSchema` | `src/models/akuity-organization-v1-unshare-ai-conversation-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUnshareAiConversation1

- **Signature**: `organizationServiceUnshareAiConversation1(request: OrganizationService.OrganizationServiceUnshareAiConversation1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUnshareAiConversation1Error>`
- **Wire**: `POST /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}/unshare`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUnshareAiConversation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUnshareAiConversation1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UnshareAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UnshareAiConversationRequest` | `akuityOrganizationV1UnshareAiConversationRequestSchema` | `src/models/akuity-organization-v1-unshare-ai-conversation-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateAiConversation

- **Signature**: `organizationServiceUpdateAiConversation(request: OrganizationService.OrganizationServiceUpdateAiConversationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateAiConversationError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/ai/conversations/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateAiConversationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateAiConversationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateAiConversationRequest` | `akuityOrganizationV1UpdateAiConversationRequestSchema` | `src/models/akuity-organization-v1-update-ai-conversation-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateAiConversationFeedback

- **Signature**: `organizationServiceUpdateAiConversationFeedback(request: OrganizationService.OrganizationServiceUpdateAiConversationFeedbackRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateAiConversationFeedbackError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/conversation-feedback`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateAiConversationFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateAiConversationFeedbackRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateAiConversationFeedbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateAiConversationFeedbackRequest` | `akuityOrganizationV1UpdateAiConversationFeedbackRequestSchema` | `src/models/akuity-organization-v1-update-ai-conversation-feedback-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateAiConversationFeedback1

- **Signature**: `organizationServiceUpdateAiConversationFeedback1(request: OrganizationService.OrganizationServiceUpdateAiConversationFeedback1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateAiConversationFeedback1Error>`
- **Wire**: `PATCH /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/conversation-feedback`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateAiConversationFeedback1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateAiConversationFeedback1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateAiConversationFeedbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateAiConversationFeedbackRequest` | `akuityOrganizationV1UpdateAiConversationFeedbackRequestSchema` | `src/models/akuity-organization-v1-update-ai-conversation-feedback-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateAiConversation1

- **Signature**: `organizationServiceUpdateAiConversation1(request: OrganizationService.OrganizationServiceUpdateAiConversation1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateAiConversation1Error>`
- **Wire**: `PUT /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateAiConversation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateAiConversation1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateAiConversationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateAiConversationRequest` | `akuityOrganizationV1UpdateAiConversationRequestSchema` | `src/models/akuity-organization-v1-update-ai-conversation-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateAiMessageFeedback

- **Signature**: `organizationServiceUpdateAiMessageFeedback(request: OrganizationService.OrganizationServiceUpdateAiMessageFeedbackRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateAiMessageFeedbackError>`
- **Wire**: `PATCH /api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/feedback`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateAiMessageFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateAiMessageFeedbackRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateAiMessageFeedbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateAiMessageFeedbackRequest` | `akuityOrganizationV1UpdateAiMessageFeedbackRequestSchema` | `src/models/akuity-organization-v1-update-ai-message-feedback-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateAiMessageFeedback1

- **Signature**: `organizationServiceUpdateAiMessageFeedback1(request: OrganizationService.OrganizationServiceUpdateAiMessageFeedback1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateAiMessageFeedback1Error>`
- **Wire**: `PATCH /ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/feedback`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateAiMessageFeedback1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateAiMessageFeedback1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `conversationId` | `path` | `conversation_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateAiMessageFeedbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateAiMessageFeedbackRequest` | `akuityOrganizationV1UpdateAiMessageFeedbackRequestSchema` | `src/models/akuity-organization-v1-update-ai-message-feedback-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateArgocdInstancesQuota

- **Signature**: `organizationServiceUpdateArgocdInstancesQuota(request: OrganizationService.OrganizationServiceUpdateArgocdInstancesQuotaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateArgocdInstancesQuotaError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/instances/quota`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateArgocdInstancesQuotaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateArgocdInstancesQuotaRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateArgocdInstancesQuotaRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateArgocdInstancesQuotaRequest` | `akuityOrganizationV1UpdateArgocdInstancesQuotaRequestSchema` | `src/models/akuity-organization-v1-update-argocd-instances-quota-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateBillingDetails

- **Signature**: `organizationServiceUpdateBillingDetails(request: OrganizationService.OrganizationServiceUpdateBillingDetailsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateBillingDetailsError>`
- **Wire**: `PATCH /api/v1/organizations/{id}/billing`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateBillingDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateBillingDetailsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1UpdateBillingDetailsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateBillingDetailsRequest` | `akuityOrganizationV1UpdateBillingDetailsRequestSchema` | `src/models/akuity-organization-v1-update-billing-details-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateCustomRole

- **Signature**: `organizationServiceUpdateCustomRole(request: OrganizationService.OrganizationServiceUpdateCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1UpdateCustomRoleResponse, OrganizationService.OrganizationServiceUpdateCustomRoleError>`
- **Wire**: `PATCH /api/v1/organizations/{organization_id}/custom-roles/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1UpdateCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateCustomRoleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateCustomRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateCustomRoleRequest` | `akuityOrganizationV1UpdateCustomRoleRequestSchema` | `src/models/akuity-organization-v1-update-custom-role-request.ts` |
| `AkuityOrganizationV1UpdateCustomRoleResponse` | `akuityOrganizationV1UpdateCustomRoleResponseSchema` | `src/models/akuity-organization-v1-update-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateKargoInstancesQuota

- **Signature**: `organizationServiceUpdateKargoInstancesQuota(request: OrganizationService.OrganizationServiceUpdateKargoInstancesQuotaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateKargoInstancesQuotaError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/kargo-instances/quota`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateKargoInstancesQuotaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateKargoInstancesQuotaRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateKargoInstancesQuotaRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateKargoInstancesQuotaRequest` | `akuityOrganizationV1UpdateKargoInstancesQuotaRequestSchema` | `src/models/akuity-organization-v1-update-kargo-instances-quota-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateNotificationConfig

- **Signature**: `organizationServiceUpdateNotificationConfig(request: OrganizationService.OrganizationServiceUpdateNotificationConfigRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1UpdateNotificationConfigResponse, OrganizationService.OrganizationServiceUpdateNotificationConfigError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/notification-configs/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1UpdateNotificationConfigResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateNotificationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateNotificationConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateNotificationConfigRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateNotificationConfigRequest` | `akuityOrganizationV1UpdateNotificationConfigRequestSchema` | `src/models/akuity-organization-v1-update-notification-config-request.ts` |
| `AkuityOrganizationV1UpdateNotificationConfigResponse` | `akuityOrganizationV1UpdateNotificationConfigResponseSchema` | `src/models/akuity-organization-v1-update-notification-config-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateOidcMap

- **Signature**: `organizationServiceUpdateOidcMap(request: OrganizationService.OrganizationServiceUpdateOidcMapRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateOidcMapError>`
- **Wire**: `PUT /api/v1/organizations/{id}/oidc-map`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateOidcMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateOidcMapRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1UpdateOidcMapRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateOidcMapRequest` | `akuityOrganizationV1UpdateOidcMapRequestSchema` | `src/models/akuity-organization-v1-update-oidc-map-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateOrganization

- **Signature**: `organizationServiceUpdateOrganization(request: OrganizationService.OrganizationServiceUpdateOrganizationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateOrganizationError>`
- **Wire**: `PUT /api/v1/organizations/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateOrganizationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1UpdateOrganizationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateOrganizationRequest` | `akuityOrganizationV1UpdateOrganizationRequestSchema` | `src/models/akuity-organization-v1-update-organization-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateOrganizationMemberRole

- **Signature**: `organizationServiceUpdateOrganizationMemberRole(request: OrganizationService.OrganizationServiceUpdateOrganizationMemberRoleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateOrganizationMemberRoleError>`
- **Wire**: `PUT /api/v1/organizations/{id}/members/{member_id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateOrganizationMemberRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateOrganizationMemberRoleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `memberId` | `path` | `member_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateOrganizationMemberRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateOrganizationMemberRoleRequest` | `akuityOrganizationV1UpdateOrganizationMemberRoleRequestSchema` | `src/models/akuity-organization-v1-update-organization-member-role-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateSubscription

- **Signature**: `organizationServiceUpdateSubscription(request: OrganizationService.OrganizationServiceUpdateSubscriptionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateSubscriptionError>`
- **Wire**: `PATCH /api/v1/organizations/{id}/billing/subscription`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateSubscriptionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AkuityOrganizationV1UpdateSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateSubscriptionRequest` | `akuityOrganizationV1UpdateSubscriptionRequestSchema` | `src/models/akuity-organization-v1-update-subscription-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateTeam

- **Signature**: `organizationServiceUpdateTeam(request: OrganizationService.OrganizationServiceUpdateTeamRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1UpdateTeamResponse, OrganizationService.OrganizationServiceUpdateTeamError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/teams/{name}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1UpdateTeamResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateTeamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateTeamRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `name` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateTeamRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateTeamRequest` | `akuityOrganizationV1UpdateTeamRequestSchema` | `src/models/akuity-organization-v1-update-team-request.ts` |
| `AkuityOrganizationV1UpdateTeamResponse` | `akuityOrganizationV1UpdateTeamResponseSchema` | `src/models/akuity-organization-v1-update-team-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateTeamOidcMap

- **Signature**: `organizationServiceUpdateTeamOidcMap(request: OrganizationService.OrganizationServiceUpdateTeamOidcMapRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateTeamOidcMapError>`
- **Wire**: `PUT /api/v1/organizations/{organization_id}/teams-oidc-map`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateTeamOidcMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateTeamOidcMapRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateTeamOidcMapRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateTeamOidcMapRequest` | `akuityOrganizationV1UpdateTeamOidcMapRequestSchema` | `src/models/akuity-organization-v1-update-team-oidc-map-request.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateWorkspace

- **Signature**: `organizationServiceUpdateWorkspace(request: OrganizationService.OrganizationServiceUpdateWorkspaceRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1UpdateWorkspaceResponse, OrganizationService.OrganizationServiceUpdateWorkspaceError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1UpdateWorkspaceResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateWorkspaceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateWorkspaceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateWorkspaceRequest` | `akuityOrganizationV1UpdateWorkspaceRequestSchema` | `src/models/akuity-organization-v1-update-workspace-request.ts` |
| `AkuityOrganizationV1UpdateWorkspaceResponse` | `akuityOrganizationV1UpdateWorkspaceResponseSchema` | `src/models/akuity-organization-v1-update-workspace-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateWorkspaceCustomRole

- **Signature**: `organizationServiceUpdateWorkspaceCustomRole(request: OrganizationService.OrganizationServiceUpdateWorkspaceCustomRoleRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1UpdateWorkspaceCustomRoleResponse, OrganizationService.OrganizationServiceUpdateWorkspaceCustomRoleError>`
- **Wire**: `PATCH /api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1UpdateWorkspaceCustomRoleResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateWorkspaceCustomRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateWorkspaceCustomRoleRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateWorkspaceCustomRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateWorkspaceCustomRoleRequest` | `akuityOrganizationV1UpdateWorkspaceCustomRoleRequestSchema` | `src/models/akuity-organization-v1-update-workspace-custom-role-request.ts` |
| `AkuityOrganizationV1UpdateWorkspaceCustomRoleResponse` | `akuityOrganizationV1UpdateWorkspaceCustomRoleResponseSchema` | `src/models/akuity-organization-v1-update-workspace-custom-role-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateWorkspaceMember

- **Signature**: `organizationServiceUpdateWorkspaceMember(request: OrganizationService.OrganizationServiceUpdateWorkspaceMemberRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1UpdateWorkspaceMemberResponse, OrganizationService.OrganizationServiceUpdateWorkspaceMemberError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members/{id}`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1UpdateWorkspaceMemberResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateWorkspaceMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateWorkspaceMemberRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `id` | `path` | — | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateWorkspaceMemberRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateWorkspaceMemberRequest` | `akuityOrganizationV1UpdateWorkspaceMemberRequestSchema` | `src/models/akuity-organization-v1-update-workspace-member-request.ts` |
| `AkuityOrganizationV1UpdateWorkspaceMemberResponse` | `akuityOrganizationV1UpdateWorkspaceMemberResponseSchema` | `src/models/akuity-organization-v1-update-workspace-member-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceUpdateWorkspaceMembers

- **Signature**: `organizationServiceUpdateWorkspaceMembers(request: OrganizationService.OrganizationServiceUpdateWorkspaceMembersRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1UpdateWorkspaceMembersResponse, OrganizationService.OrganizationServiceUpdateWorkspaceMembersError>`
- **Wire**: `PUT /api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1UpdateWorkspaceMembersResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceUpdateWorkspaceMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceUpdateWorkspaceMembersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `workspaceId` | `path` | `workspace_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1UpdateWorkspaceMembersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1UpdateWorkspaceMembersRequest` | `akuityOrganizationV1UpdateWorkspaceMembersRequestSchema` | `src/models/akuity-organization-v1-update-workspace-members-request.ts` |
| `AkuityOrganizationV1UpdateWorkspaceMembersResponse` | `akuityOrganizationV1UpdateWorkspaceMembersResponseSchema` | `src/models/akuity-organization-v1-update-workspace-members-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

### organizationServiceVerifyOrganizationDomains

- **Signature**: `organizationServiceVerifyOrganizationDomains(request: OrganizationService.OrganizationServiceVerifyOrganizationDomainsRequest, options?: RequestOptions): ApiPromise<AkuityOrganizationV1VerifyOrganizationDomainsResponse, OrganizationService.OrganizationServiceVerifyOrganizationDomainsError>`
- **Wire**: `POST /api/v1/organizations/{organization_id}/domains`
- **Auth**: `basicAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AkuityOrganizationV1VerifyOrganizationDomainsResponse`
- **Error**: `AkuityError` with `kind: "api"`, an instance of `OrganizationService.OrganizationServiceVerifyOrganizationDomainsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"googleRpcStatus"` [401] `GoogleRpcStatus` · `"googleRpcStatus2"` [403] `GoogleRpcStatus` · `"googleRpcStatus3"` [404] `GoogleRpcStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationService.OrganizationServiceVerifyOrganizationDomainsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `organizationId` | `path` | `organization_id` | `string` | yes |
| `body` | `body` | — | `AkuityOrganizationV1VerifyOrganizationDomainsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AkuityOrganizationV1VerifyOrganizationDomainsRequest` | `akuityOrganizationV1VerifyOrganizationDomainsRequestSchema` | `src/models/akuity-organization-v1-verify-organization-domains-request.ts` |
| `AkuityOrganizationV1VerifyOrganizationDomainsResponse` | `akuityOrganizationV1VerifyOrganizationDomainsResponseSchema` | `src/models/akuity-organization-v1-verify-organization-domains-response.ts` |
| `GoogleRpcStatus` | `googleRpcStatusSchema` | `src/models/google-rpc-status.ts` |

