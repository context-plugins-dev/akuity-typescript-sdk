import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  akuityOrganizationV1AddTeamMemberRequestSchema,
  type AkuityOrganizationV1AddTeamMemberRequest,
} from "../models/akuity-organization-v1-add-team-member-request.js";
import {
  akuityOrganizationV1AddTeamMemberResponseSchema,
  type AkuityOrganizationV1AddTeamMemberResponse,
} from "../models/akuity-organization-v1-add-team-member-response.js";
import {
  akuityOrganizationV1AddWorkspaceMemberRequestSchema,
  type AkuityOrganizationV1AddWorkspaceMemberRequest,
} from "../models/akuity-organization-v1-add-workspace-member-request.js";
import {
  akuityOrganizationV1AddWorkspaceMemberResponseSchema,
  type AkuityOrganizationV1AddWorkspaceMemberResponse,
} from "../models/akuity-organization-v1-add-workspace-member-response.js";
import {
  akuityOrganizationV1ApplicationFillerSchema,
  type AkuityOrganizationV1ApplicationFiller,
} from "../models/akuity-organization-v1-application-filler.js";
import {
  akuityOrganizationV1ApplicationGroupBySchema,
  type AkuityOrganizationV1ApplicationGroupBy,
} from "../models/akuity-organization-v1-application-group-by.js";
import {
  akuityOrganizationV1BillingCheckoutRequestSchema,
  type AkuityOrganizationV1BillingCheckoutRequest,
} from "../models/akuity-organization-v1-billing-checkout-request.js";
import {
  akuityOrganizationV1BillingCheckoutResponseSchema,
  type AkuityOrganizationV1BillingCheckoutResponse,
} from "../models/akuity-organization-v1-billing-checkout-response.js";
import {
  akuityOrganizationV1CancelSubscriptionRequestSchema,
  type AkuityOrganizationV1CancelSubscriptionRequest,
} from "../models/akuity-organization-v1-cancel-subscription-request.js";
import {
  akuityOrganizationV1ContainerStatusSchema,
  type AkuityOrganizationV1ContainerStatus,
} from "../models/akuity-organization-v1-container-status.js";
import {
  akuityOrganizationV1ContainerTypeSchema,
  type AkuityOrganizationV1ContainerType,
} from "../models/akuity-organization-v1-container-type.js";
import {
  akuityOrganizationV1CreateAiConversationRequestSchema,
  type AkuityOrganizationV1CreateAiConversationRequest,
} from "../models/akuity-organization-v1-create-ai-conversation-request.js";
import {
  akuityOrganizationV1CreateAiConversationResponseSchema,
  type AkuityOrganizationV1CreateAiConversationResponse,
} from "../models/akuity-organization-v1-create-ai-conversation-response.js";
import {
  akuityOrganizationV1CreateAiMessageRequestSchema,
  type AkuityOrganizationV1CreateAiMessageRequest,
} from "../models/akuity-organization-v1-create-ai-message-request.js";
import {
  akuityOrganizationV1CreateCustomRoleRequestSchema,
  type AkuityOrganizationV1CreateCustomRoleRequest,
} from "../models/akuity-organization-v1-create-custom-role-request.js";
import {
  akuityOrganizationV1CreateCustomRoleResponseSchema,
  type AkuityOrganizationV1CreateCustomRoleResponse,
} from "../models/akuity-organization-v1-create-custom-role-response.js";
import {
  akuityOrganizationV1CreateNotificationConfigRequestSchema,
  type AkuityOrganizationV1CreateNotificationConfigRequest,
} from "../models/akuity-organization-v1-create-notification-config-request.js";
import {
  akuityOrganizationV1CreateNotificationConfigResponseSchema,
  type AkuityOrganizationV1CreateNotificationConfigResponse,
} from "../models/akuity-organization-v1-create-notification-config-response.js";
import {
  akuityOrganizationV1CreateOrganizationApiKeyRequestSchema,
  type AkuityOrganizationV1CreateOrganizationApiKeyRequest,
} from "../models/akuity-organization-v1-create-organization-api-key-request.js";
import {
  akuityOrganizationV1CreateOrganizationApiKeyResponseSchema,
  type AkuityOrganizationV1CreateOrganizationApiKeyResponse,
} from "../models/akuity-organization-v1-create-organization-api-key-response.js";
import {
  akuityOrganizationV1CreateOrganizationRequestSchema,
  type AkuityOrganizationV1CreateOrganizationRequest,
} from "../models/akuity-organization-v1-create-organization-request.js";
import {
  akuityOrganizationV1CreateOrganizationResponseSchema,
  type AkuityOrganizationV1CreateOrganizationResponse,
} from "../models/akuity-organization-v1-create-organization-response.js";
import {
  akuityOrganizationV1CreateTeamRequestSchema,
  type AkuityOrganizationV1CreateTeamRequest,
} from "../models/akuity-organization-v1-create-team-request.js";
import {
  akuityOrganizationV1CreateTeamResponseSchema,
  type AkuityOrganizationV1CreateTeamResponse,
} from "../models/akuity-organization-v1-create-team-response.js";
import {
  akuityOrganizationV1CreateWorkspaceApiKeyRequestSchema,
  type AkuityOrganizationV1CreateWorkspaceApiKeyRequest,
} from "../models/akuity-organization-v1-create-workspace-api-key-request.js";
import {
  akuityOrganizationV1CreateWorkspaceApiKeyResponseSchema,
  type AkuityOrganizationV1CreateWorkspaceApiKeyResponse,
} from "../models/akuity-organization-v1-create-workspace-api-key-response.js";
import {
  akuityOrganizationV1CreateWorkspaceCustomRoleRequestSchema,
  type AkuityOrganizationV1CreateWorkspaceCustomRoleRequest,
} from "../models/akuity-organization-v1-create-workspace-custom-role-request.js";
import {
  akuityOrganizationV1CreateWorkspaceCustomRoleResponseSchema,
  type AkuityOrganizationV1CreateWorkspaceCustomRoleResponse,
} from "../models/akuity-organization-v1-create-workspace-custom-role-response.js";
import {
  akuityOrganizationV1CreateWorkspaceRequestSchema,
  type AkuityOrganizationV1CreateWorkspaceRequest,
} from "../models/akuity-organization-v1-create-workspace-request.js";
import {
  akuityOrganizationV1CreateWorkspaceResponseSchema,
  type AkuityOrganizationV1CreateWorkspaceResponse,
} from "../models/akuity-organization-v1-create-workspace-response.js";
import {
  akuityOrganizationV1DeliveryMethodSchema,
  type AkuityOrganizationV1DeliveryMethod,
} from "../models/akuity-organization-v1-delivery-method.js";
import {
  akuityOrganizationV1EnsureSsoConfigurationRequestSchema,
  type AkuityOrganizationV1EnsureSsoConfigurationRequest,
} from "../models/akuity-organization-v1-ensure-sso-configuration-request.js";
import {
  akuityOrganizationV1EnsureSsoConfigurationResponseSchema,
  type AkuityOrganizationV1EnsureSsoConfigurationResponse,
} from "../models/akuity-organization-v1-ensure-sso-configuration-response.js";
import {
  akuityOrganizationV1GetAiConversationResponseSchema,
  type AkuityOrganizationV1GetAiConversationResponse,
} from "../models/akuity-organization-v1-get-ai-conversation-response.js";
import {
  akuityOrganizationV1GetAiConversationStreamResponseSchema,
  type AkuityOrganizationV1GetAiConversationStreamResponse,
} from "../models/akuity-organization-v1-get-ai-conversation-stream-response.js";
import {
  akuityOrganizationV1GetAiModelsResponseSchema,
  type AkuityOrganizationV1GetAiModelsResponse,
} from "../models/akuity-organization-v1-get-ai-models-response.js";
import {
  akuityOrganizationV1GetAiProviderModelsResponseSchema,
  type AkuityOrganizationV1GetAiProviderModelsResponse,
} from "../models/akuity-organization-v1-get-ai-provider-models-response.js";
import {
  akuityOrganizationV1GetAuditLogsResponseSchema,
  type AkuityOrganizationV1GetAuditLogsResponse,
} from "../models/akuity-organization-v1-get-audit-logs-response.js";
import {
  akuityOrganizationV1GetAvailableAddonsResponseSchema,
  type AkuityOrganizationV1GetAvailableAddonsResponse,
} from "../models/akuity-organization-v1-get-available-addons-response.js";
import {
  akuityOrganizationV1GetCustomRoleResponseSchema,
  type AkuityOrganizationV1GetCustomRoleResponse,
} from "../models/akuity-organization-v1-get-custom-role-response.js";
import {
  akuityOrganizationV1GetCustomerDetailsResponseSchema,
  type AkuityOrganizationV1GetCustomerDetailsResponse,
} from "../models/akuity-organization-v1-get-customer-details-response.js";
import {
  akuityOrganizationV1GetFeatureStatusesResponseSchema,
  type AkuityOrganizationV1GetFeatureStatusesResponse,
} from "../models/akuity-organization-v1-get-feature-statuses-response.js";
import {
  akuityOrganizationV1GetKubeVisionUsageResponseSchema,
  type AkuityOrganizationV1GetKubeVisionUsageResponse,
} from "../models/akuity-organization-v1-get-kube-vision-usage-response.js";
import {
  akuityOrganizationV1GetKubernetesAssistantSuggestionRequestSchema,
  type AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest,
} from "../models/akuity-organization-v1-get-kubernetes-assistant-suggestion-request.js";
import {
  akuityOrganizationV1GetKubernetesAssistantSuggestionResponseSchema,
  type AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse,
} from "../models/akuity-organization-v1-get-kubernetes-assistant-suggestion-response.js";
import {
  akuityOrganizationV1GetKubernetesClusterDetailResponseSchema,
  type AkuityOrganizationV1GetKubernetesClusterDetailResponse,
} from "../models/akuity-organization-v1-get-kubernetes-cluster-detail-response.js";
import {
  akuityOrganizationV1GetKubernetesContainerResponseSchema,
  type AkuityOrganizationV1GetKubernetesContainerResponse,
} from "../models/akuity-organization-v1-get-kubernetes-container-response.js";
import {
  akuityOrganizationV1GetKubernetesEventsResponseSchema,
  type AkuityOrganizationV1GetKubernetesEventsResponse,
} from "../models/akuity-organization-v1-get-kubernetes-events-response.js";
import {
  akuityOrganizationV1GetKubernetesImageDetailResponseSchema,
  type AkuityOrganizationV1GetKubernetesImageDetailResponse,
} from "../models/akuity-organization-v1-get-kubernetes-image-detail-response.js";
import {
  akuityOrganizationV1GetKubernetesLogsResponseSchema,
  type AkuityOrganizationV1GetKubernetesLogsResponse,
} from "../models/akuity-organization-v1-get-kubernetes-logs-response.js";
import {
  akuityOrganizationV1GetKubernetesManifestResponseSchema,
  type AkuityOrganizationV1GetKubernetesManifestResponse,
} from "../models/akuity-organization-v1-get-kubernetes-manifest-response.js";
import {
  akuityOrganizationV1GetKubernetesNamespaceDetailResponseSchema,
  type AkuityOrganizationV1GetKubernetesNamespaceDetailResponse,
} from "../models/akuity-organization-v1-get-kubernetes-namespace-detail-response.js";
import {
  akuityOrganizationV1GetKubernetesNodeResponseSchema,
  type AkuityOrganizationV1GetKubernetesNodeResponse,
} from "../models/akuity-organization-v1-get-kubernetes-node-response.js";
import {
  akuityOrganizationV1GetKubernetesPodResponseSchema,
  type AkuityOrganizationV1GetKubernetesPodResponse,
} from "../models/akuity-organization-v1-get-kubernetes-pod-response.js";
import {
  akuityOrganizationV1GetKubernetesResourceDetailResponseSchema,
  type AkuityOrganizationV1GetKubernetesResourceDetailResponse,
} from "../models/akuity-organization-v1-get-kubernetes-resource-detail-response.js";
import {
  akuityOrganizationV1GetKubernetesResourceDiffResponseSchema,
  type AkuityOrganizationV1GetKubernetesResourceDiffResponse,
} from "../models/akuity-organization-v1-get-kubernetes-resource-diff-response.js";
import {
  akuityOrganizationV1GetKubernetesSummaryResponseSchema,
  type AkuityOrganizationV1GetKubernetesSummaryResponse,
} from "../models/akuity-organization-v1-get-kubernetes-summary-response.js";
import {
  akuityOrganizationV1GetNotificationConfigResponseSchema,
  type AkuityOrganizationV1GetNotificationConfigResponse,
} from "../models/akuity-organization-v1-get-notification-config-response.js";
import {
  akuityOrganizationV1GetNotificationDeliveryHistoryDetailResponseSchema,
  type AkuityOrganizationV1GetNotificationDeliveryHistoryDetailResponse,
} from "../models/akuity-organization-v1-get-notification-delivery-history-detail-response.js";
import {
  akuityOrganizationV1GetOidcMapResponseSchema,
  type AkuityOrganizationV1GetOidcMapResponse,
} from "../models/akuity-organization-v1-get-oidc-map-response.js";
import {
  akuityOrganizationV1GetOrganizationPermissionsResponseSchema,
  type AkuityOrganizationV1GetOrganizationPermissionsResponse,
} from "../models/akuity-organization-v1-get-organization-permissions-response.js";
import {
  akuityOrganizationV1GetOrganizationResponseSchema,
  type AkuityOrganizationV1GetOrganizationResponse,
} from "../models/akuity-organization-v1-get-organization-response.js";
import {
  akuityOrganizationV1GetSsoConfigurationResponseSchema,
  type AkuityOrganizationV1GetSsoConfigurationResponse,
} from "../models/akuity-organization-v1-get-sso-configuration-response.js";
import {
  akuityOrganizationV1GetTeamMemberResponseSchema,
  type AkuityOrganizationV1GetTeamMemberResponse,
} from "../models/akuity-organization-v1-get-team-member-response.js";
import {
  akuityOrganizationV1GetTeamOidcMapResponseSchema,
  type AkuityOrganizationV1GetTeamOidcMapResponse,
} from "../models/akuity-organization-v1-get-team-oidc-map-response.js";
import {
  akuityOrganizationV1GetTeamResponseSchema,
  type AkuityOrganizationV1GetTeamResponse,
} from "../models/akuity-organization-v1-get-team-response.js";
import {
  akuityOrganizationV1GetUserRoleInOrganizationResponseSchema,
  type AkuityOrganizationV1GetUserRoleInOrganizationResponse,
} from "../models/akuity-organization-v1-get-user-role-in-organization-response.js";
import {
  akuityOrganizationV1GetWorkspaceCustomRoleResponseSchema,
  type AkuityOrganizationV1GetWorkspaceCustomRoleResponse,
} from "../models/akuity-organization-v1-get-workspace-custom-role-response.js";
import {
  akuityOrganizationV1GetWorkspaceMemberResponseSchema,
  type AkuityOrganizationV1GetWorkspaceMemberResponse,
} from "../models/akuity-organization-v1-get-workspace-member-response.js";
import {
  akuityOrganizationV1GetWorkspaceResponseSchema,
  type AkuityOrganizationV1GetWorkspaceResponse,
} from "../models/akuity-organization-v1-get-workspace-response.js";
import {
  akuityOrganizationV1HealthStatusSchema,
  type AkuityOrganizationV1HealthStatus,
} from "../models/akuity-organization-v1-health-status.js";
import {
  akuityOrganizationV1IncidentStatusSchema,
  type AkuityOrganizationV1IncidentStatus,
} from "../models/akuity-organization-v1-incident-status.js";
import {
  akuityOrganizationV1InviteMembersRequestSchema,
  type AkuityOrganizationV1InviteMembersRequest,
} from "../models/akuity-organization-v1-invite-members-request.js";
import {
  akuityOrganizationV1JoinOrganizationResponseSchema,
  type AkuityOrganizationV1JoinOrganizationResponse,
} from "../models/akuity-organization-v1-join-organization-response.js";
import {
  akuityOrganizationV1ListAiConversationSuggestionsRequestSchema,
  type AkuityOrganizationV1ListAiConversationSuggestionsRequest,
} from "../models/akuity-organization-v1-list-ai-conversation-suggestions-request.js";
import {
  akuityOrganizationV1ListAiConversationSuggestionsResponseSchema,
  type AkuityOrganizationV1ListAiConversationSuggestionsResponse,
} from "../models/akuity-organization-v1-list-ai-conversation-suggestions-response.js";
import {
  akuityOrganizationV1ListAiConversationsResponseSchema,
  type AkuityOrganizationV1ListAiConversationsResponse,
} from "../models/akuity-organization-v1-list-ai-conversations-response.js";
import {
  akuityOrganizationV1ListAiToolsResponseSchema,
  type AkuityOrganizationV1ListAiToolsResponse,
} from "../models/akuity-organization-v1-list-ai-tools-response.js";
import {
  akuityOrganizationV1ListArgoCdApplicationsResponseSchema,
  type AkuityOrganizationV1ListArgoCdApplicationsResponse,
} from "../models/akuity-organization-v1-list-argo-cd-applications-response.js";
import {
  akuityOrganizationV1ListArgocdInstancesQuotaResponseSchema,
  type AkuityOrganizationV1ListArgocdInstancesQuotaResponse,
} from "../models/akuity-organization-v1-list-argocd-instances-quota-response.js";
import {
  akuityOrganizationV1ListAuditLogsArchivesResponseSchema,
  type AkuityOrganizationV1ListAuditLogsArchivesResponse,
} from "../models/akuity-organization-v1-list-audit-logs-archives-response.js";
import {
  akuityOrganizationV1ListAuthenticatedUserOrganizationsResponseSchema,
  type AkuityOrganizationV1ListAuthenticatedUserOrganizationsResponse,
} from "../models/akuity-organization-v1-list-authenticated-user-organizations-response.js";
import {
  akuityOrganizationV1ListAvailablePlansResponseSchema,
  type AkuityOrganizationV1ListAvailablePlansResponse,
} from "../models/akuity-organization-v1-list-available-plans-response.js";
import {
  akuityOrganizationV1ListCustomRolesResponseSchema,
  type AkuityOrganizationV1ListCustomRolesResponse,
} from "../models/akuity-organization-v1-list-custom-roles-response.js";
import {
  akuityOrganizationV1ListKargoInstancesQuotaResponseSchema,
  type AkuityOrganizationV1ListKargoInstancesQuotaResponse,
} from "../models/akuity-organization-v1-list-kargo-instances-quota-response.js";
import {
  akuityOrganizationV1ListKubernetesAuditLogsResponseSchema,
  type AkuityOrganizationV1ListKubernetesAuditLogsResponse,
} from "../models/akuity-organization-v1-list-kubernetes-audit-logs-response.js";
import {
  akuityOrganizationV1ListKubernetesContainersResponseSchema,
  type AkuityOrganizationV1ListKubernetesContainersResponse,
} from "../models/akuity-organization-v1-list-kubernetes-containers-response.js";
import {
  akuityOrganizationV1ListKubernetesDeprecatedApIsResponseSchema,
  type AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse,
} from "../models/akuity-organization-v1-list-kubernetes-deprecated-ap-is-response.js";
import {
  akuityOrganizationV1ListKubernetesEnabledClustersResponseSchema,
  type AkuityOrganizationV1ListKubernetesEnabledClustersResponse,
} from "../models/akuity-organization-v1-list-kubernetes-enabled-clusters-response.js";
import {
  akuityOrganizationV1ListKubernetesImagesResponseSchema,
  type AkuityOrganizationV1ListKubernetesImagesResponse,
} from "../models/akuity-organization-v1-list-kubernetes-images-response.js";
import {
  akuityOrganizationV1ListKubernetesNamespacesDetailsResponseSchema,
  type AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse,
} from "../models/akuity-organization-v1-list-kubernetes-namespaces-details-response.js";
import {
  akuityOrganizationV1ListKubernetesNamespacesResponseSchema,
  type AkuityOrganizationV1ListKubernetesNamespacesResponse,
} from "../models/akuity-organization-v1-list-kubernetes-namespaces-response.js";
import {
  akuityOrganizationV1ListKubernetesNodesResponseSchema,
  type AkuityOrganizationV1ListKubernetesNodesResponse,
} from "../models/akuity-organization-v1-list-kubernetes-nodes-response.js";
import {
  akuityOrganizationV1ListKubernetesPodsResponseSchema,
  type AkuityOrganizationV1ListKubernetesPodsResponse,
} from "../models/akuity-organization-v1-list-kubernetes-pods-response.js";
import {
  akuityOrganizationV1ListKubernetesResourceTypesResponseSchema,
  type AkuityOrganizationV1ListKubernetesResourceTypesResponse,
} from "../models/akuity-organization-v1-list-kubernetes-resource-types-response.js";
import {
  akuityOrganizationV1ListKubernetesResourcesResponseSchema,
  type AkuityOrganizationV1ListKubernetesResourcesResponse,
} from "../models/akuity-organization-v1-list-kubernetes-resources-response.js";
import {
  akuityOrganizationV1ListKubernetesTimelineEventsResponseSchema,
  type AkuityOrganizationV1ListKubernetesTimelineEventsResponse,
} from "../models/akuity-organization-v1-list-kubernetes-timeline-events-response.js";
import {
  akuityOrganizationV1ListKubernetesTimelineResourcesResponseSchema,
  type AkuityOrganizationV1ListKubernetesTimelineResourcesResponse,
} from "../models/akuity-organization-v1-list-kubernetes-timeline-resources-response.js";
import {
  akuityOrganizationV1ListNotificationConfigsResponseSchema,
  type AkuityOrganizationV1ListNotificationConfigsResponse,
} from "../models/akuity-organization-v1-list-notification-configs-response.js";
import {
  akuityOrganizationV1ListNotificationDeliveryHistoryResponseSchema,
  type AkuityOrganizationV1ListNotificationDeliveryHistoryResponse,
} from "../models/akuity-organization-v1-list-notification-delivery-history-response.js";
import {
  akuityOrganizationV1ListOrganizationApiKeysResponseSchema,
  type AkuityOrganizationV1ListOrganizationApiKeysResponse,
} from "../models/akuity-organization-v1-list-organization-api-keys-response.js";
import {
  akuityOrganizationV1ListOrganizationDomainsResponseSchema,
  type AkuityOrganizationV1ListOrganizationDomainsResponse,
} from "../models/akuity-organization-v1-list-organization-domains-response.js";
import {
  akuityOrganizationV1ListOrganizationInviteesResponseSchema,
  type AkuityOrganizationV1ListOrganizationInviteesResponse,
} from "../models/akuity-organization-v1-list-organization-invitees-response.js";
import {
  akuityOrganizationV1ListOrganizationMembersResponseSchema,
  type AkuityOrganizationV1ListOrganizationMembersResponse,
} from "../models/akuity-organization-v1-list-organization-members-response.js";
import {
  akuityOrganizationV1ListTeamMembersResponseSchema,
  type AkuityOrganizationV1ListTeamMembersResponse,
} from "../models/akuity-organization-v1-list-team-members-response.js";
import {
  akuityOrganizationV1ListTeamsResponseSchema,
  type AkuityOrganizationV1ListTeamsResponse,
} from "../models/akuity-organization-v1-list-teams-response.js";
import {
  akuityOrganizationV1ListUsersMfaStatusResponseSchema,
  type AkuityOrganizationV1ListUsersMfaStatusResponse,
} from "../models/akuity-organization-v1-list-users-mfa-status-response.js";
import {
  akuityOrganizationV1ListWorkspaceApiKeysResponseSchema,
  type AkuityOrganizationV1ListWorkspaceApiKeysResponse,
} from "../models/akuity-organization-v1-list-workspace-api-keys-response.js";
import {
  akuityOrganizationV1ListWorkspaceCustomRolesResponseSchema,
  type AkuityOrganizationV1ListWorkspaceCustomRolesResponse,
} from "../models/akuity-organization-v1-list-workspace-custom-roles-response.js";
import {
  akuityOrganizationV1ListWorkspaceMembersResponseSchema,
  type AkuityOrganizationV1ListWorkspaceMembersResponse,
} from "../models/akuity-organization-v1-list-workspace-members-response.js";
import {
  akuityOrganizationV1ListWorkspacesResponseSchema,
  type AkuityOrganizationV1ListWorkspacesResponse,
} from "../models/akuity-organization-v1-list-workspaces-response.js";
import {
  akuityOrganizationV1NamespaceFillerSchema,
  type AkuityOrganizationV1NamespaceFiller,
} from "../models/akuity-organization-v1-namespace-filler.js";
import {
  akuityOrganizationV1NamespaceGroupBySchema,
  type AkuityOrganizationV1NamespaceGroupBy,
} from "../models/akuity-organization-v1-namespace-group-by.js";
import {
  akuityOrganizationV1NodeFillerSchema,
  type AkuityOrganizationV1NodeFiller,
} from "../models/akuity-organization-v1-node-filler.js";
import {
  akuityOrganizationV1NodeGroupBySchema,
  type AkuityOrganizationV1NodeGroupBy,
} from "../models/akuity-organization-v1-node-group-by.js";
import {
  akuityOrganizationV1PingNotificationConfigRequestSchema,
  type AkuityOrganizationV1PingNotificationConfigRequest,
} from "../models/akuity-organization-v1-ping-notification-config-request.js";
import {
  akuityOrganizationV1PodFillerSchema,
  type AkuityOrganizationV1PodFiller,
} from "../models/akuity-organization-v1-pod-filler.js";
import {
  akuityOrganizationV1PodGroupBySchema,
  type AkuityOrganizationV1PodGroupBy,
} from "../models/akuity-organization-v1-pod-group-by.js";
import {
  akuityOrganizationV1RedeliverNotificationRequestSchema,
  type AkuityOrganizationV1RedeliverNotificationRequest,
} from "../models/akuity-organization-v1-redeliver-notification-request.js";
import {
  akuityOrganizationV1RequestMfaResetRequestSchema,
  type AkuityOrganizationV1RequestMfaResetRequest,
} from "../models/akuity-organization-v1-request-mfa-reset-request.js";
import {
  akuityOrganizationV1ResolveIncidentsRequestSchema,
  type AkuityOrganizationV1ResolveIncidentsRequest,
} from "../models/akuity-organization-v1-resolve-incidents-request.js";
import {
  akuityOrganizationV1ResolveKubernetesAssistantConversationRequestSchema,
  type AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest,
} from "../models/akuity-organization-v1-resolve-kubernetes-assistant-conversation-request.js";
import {
  akuityOrganizationV1ResolveKubernetesAssistantConversationResponseSchema,
  type AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse,
} from "../models/akuity-organization-v1-resolve-kubernetes-assistant-conversation-response.js";
import {
  akuityOrganizationV1ScheduledTaskStatusSchema,
  type AkuityOrganizationV1ScheduledTaskStatus,
} from "../models/akuity-organization-v1-scheduled-task-status.js";
import {
  akuityOrganizationV1SetAiToolApprovalStatusRequestSchema,
  type AkuityOrganizationV1SetAiToolApprovalStatusRequest,
} from "../models/akuity-organization-v1-set-ai-tool-approval-status-request.js";
import {
  akuityOrganizationV1ShareAiConversationRequestSchema,
  type AkuityOrganizationV1ShareAiConversationRequest,
} from "../models/akuity-organization-v1-share-ai-conversation-request.js";
import {
  akuityOrganizationV1ShareAiConversationResponseSchema,
  type AkuityOrganizationV1ShareAiConversationResponse,
} from "../models/akuity-organization-v1-share-ai-conversation-response.js";
import {
  akuityOrganizationV1SpotlightSearchKubernetesResourcesResponseSchema,
  type AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse,
} from "../models/akuity-organization-v1-spotlight-search-kubernetes-resources-response.js";
import {
  akuityOrganizationV1SuspendAiConversationRequestSchema,
  type AkuityOrganizationV1SuspendAiConversationRequest,
} from "../models/akuity-organization-v1-suspend-ai-conversation-request.js";
import {
  akuityOrganizationV1UninviteOrganizationMemberRequestSchema,
  type AkuityOrganizationV1UninviteOrganizationMemberRequest,
} from "../models/akuity-organization-v1-uninvite-organization-member-request.js";
import {
  akuityOrganizationV1UnshareAiConversationRequestSchema,
  type AkuityOrganizationV1UnshareAiConversationRequest,
} from "../models/akuity-organization-v1-unshare-ai-conversation-request.js";
import {
  akuityOrganizationV1UpdateAiConversationFeedbackRequestSchema,
  type AkuityOrganizationV1UpdateAiConversationFeedbackRequest,
} from "../models/akuity-organization-v1-update-ai-conversation-feedback-request.js";
import {
  akuityOrganizationV1UpdateAiConversationRequestSchema,
  type AkuityOrganizationV1UpdateAiConversationRequest,
} from "../models/akuity-organization-v1-update-ai-conversation-request.js";
import {
  akuityOrganizationV1UpdateAiMessageFeedbackRequestSchema,
  type AkuityOrganizationV1UpdateAiMessageFeedbackRequest,
} from "../models/akuity-organization-v1-update-ai-message-feedback-request.js";
import {
  akuityOrganizationV1UpdateArgocdInstancesQuotaRequestSchema,
  type AkuityOrganizationV1UpdateArgocdInstancesQuotaRequest,
} from "../models/akuity-organization-v1-update-argocd-instances-quota-request.js";
import {
  akuityOrganizationV1UpdateBillingDetailsRequestSchema,
  type AkuityOrganizationV1UpdateBillingDetailsRequest,
} from "../models/akuity-organization-v1-update-billing-details-request.js";
import {
  akuityOrganizationV1UpdateCustomRoleRequestSchema,
  type AkuityOrganizationV1UpdateCustomRoleRequest,
} from "../models/akuity-organization-v1-update-custom-role-request.js";
import {
  akuityOrganizationV1UpdateCustomRoleResponseSchema,
  type AkuityOrganizationV1UpdateCustomRoleResponse,
} from "../models/akuity-organization-v1-update-custom-role-response.js";
import {
  akuityOrganizationV1UpdateKargoInstancesQuotaRequestSchema,
  type AkuityOrganizationV1UpdateKargoInstancesQuotaRequest,
} from "../models/akuity-organization-v1-update-kargo-instances-quota-request.js";
import {
  akuityOrganizationV1UpdateNotificationConfigRequestSchema,
  type AkuityOrganizationV1UpdateNotificationConfigRequest,
} from "../models/akuity-organization-v1-update-notification-config-request.js";
import {
  akuityOrganizationV1UpdateNotificationConfigResponseSchema,
  type AkuityOrganizationV1UpdateNotificationConfigResponse,
} from "../models/akuity-organization-v1-update-notification-config-response.js";
import {
  akuityOrganizationV1UpdateOidcMapRequestSchema,
  type AkuityOrganizationV1UpdateOidcMapRequest,
} from "../models/akuity-organization-v1-update-oidc-map-request.js";
import {
  akuityOrganizationV1UpdateOrganizationMemberRoleRequestSchema,
  type AkuityOrganizationV1UpdateOrganizationMemberRoleRequest,
} from "../models/akuity-organization-v1-update-organization-member-role-request.js";
import {
  akuityOrganizationV1UpdateOrganizationRequestSchema,
  type AkuityOrganizationV1UpdateOrganizationRequest,
} from "../models/akuity-organization-v1-update-organization-request.js";
import {
  akuityOrganizationV1UpdateSubscriptionRequestSchema,
  type AkuityOrganizationV1UpdateSubscriptionRequest,
} from "../models/akuity-organization-v1-update-subscription-request.js";
import {
  akuityOrganizationV1UpdateTeamOidcMapRequestSchema,
  type AkuityOrganizationV1UpdateTeamOidcMapRequest,
} from "../models/akuity-organization-v1-update-team-oidc-map-request.js";
import {
  akuityOrganizationV1UpdateTeamRequestSchema,
  type AkuityOrganizationV1UpdateTeamRequest,
} from "../models/akuity-organization-v1-update-team-request.js";
import {
  akuityOrganizationV1UpdateTeamResponseSchema,
  type AkuityOrganizationV1UpdateTeamResponse,
} from "../models/akuity-organization-v1-update-team-response.js";
import {
  akuityOrganizationV1UpdateWorkspaceCustomRoleRequestSchema,
  type AkuityOrganizationV1UpdateWorkspaceCustomRoleRequest,
} from "../models/akuity-organization-v1-update-workspace-custom-role-request.js";
import {
  akuityOrganizationV1UpdateWorkspaceCustomRoleResponseSchema,
  type AkuityOrganizationV1UpdateWorkspaceCustomRoleResponse,
} from "../models/akuity-organization-v1-update-workspace-custom-role-response.js";
import {
  akuityOrganizationV1UpdateWorkspaceMemberRequestSchema,
  type AkuityOrganizationV1UpdateWorkspaceMemberRequest,
} from "../models/akuity-organization-v1-update-workspace-member-request.js";
import {
  akuityOrganizationV1UpdateWorkspaceMemberResponseSchema,
  type AkuityOrganizationV1UpdateWorkspaceMemberResponse,
} from "../models/akuity-organization-v1-update-workspace-member-response.js";
import {
  akuityOrganizationV1UpdateWorkspaceMembersRequestSchema,
  type AkuityOrganizationV1UpdateWorkspaceMembersRequest,
} from "../models/akuity-organization-v1-update-workspace-members-request.js";
import {
  akuityOrganizationV1UpdateWorkspaceMembersResponseSchema,
  type AkuityOrganizationV1UpdateWorkspaceMembersResponse,
} from "../models/akuity-organization-v1-update-workspace-members-response.js";
import {
  akuityOrganizationV1UpdateWorkspaceRequestSchema,
  type AkuityOrganizationV1UpdateWorkspaceRequest,
} from "../models/akuity-organization-v1-update-workspace-request.js";
import {
  akuityOrganizationV1UpdateWorkspaceResponseSchema,
  type AkuityOrganizationV1UpdateWorkspaceResponse,
} from "../models/akuity-organization-v1-update-workspace-response.js";
import {
  akuityOrganizationV1VerifyOrganizationDomainsRequestSchema,
  type AkuityOrganizationV1VerifyOrganizationDomainsRequest,
} from "../models/akuity-organization-v1-verify-organization-domains-request.js";
import {
  akuityOrganizationV1VerifyOrganizationDomainsResponseSchema,
  type AkuityOrganizationV1VerifyOrganizationDomainsResponse,
} from "../models/akuity-organization-v1-verify-organization-domains-response.js";
import { akuityTypesIdV1TypeSchema, type AkuityTypesIdV1Type } from "../models/akuity-types-id-v1-type.js";
import {
  akuityTypesK8Sv1DeprecatedInfoSeveritySchema,
  type AkuityTypesK8SV1DeprecatedInfoSeverity,
} from "../models/akuity-types-k8-sv1-deprecated-info-severity.js";
import { googleRpcStatusSchema, type GoogleRpcStatus } from "../models/google-rpc-status.js";
import type { Servers } from "../servers.js";

export class OrganizationService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Team Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceAddTeamMemberError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceAddTeamMember(
    request: OrganizationService.OrganizationServiceAddTeamMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1AddTeamMemberResponse,
    OrganizationService.OrganizationServiceAddTeamMemberError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams/{team_name}/members"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "team_name", value: request.teamName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1AddTeamMemberRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1AddTeamMemberResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceAddTeamMemberError,
      },
      options,
    );
  }

  /**
   * Add Workspace Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceAddWorkspaceMemberError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceAddWorkspaceMember(
    request: OrganizationService.OrganizationServiceAddWorkspaceMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1AddWorkspaceMemberResponse,
    OrganizationService.OrganizationServiceAddWorkspaceMemberError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/member"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1AddWorkspaceMemberRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1AddWorkspaceMemberResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceAddWorkspaceMemberError,
      },
      options,
    );
  }

  /**
   * Billing Checkout
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceBillingCheckoutError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceBillingCheckout(
    request: OrganizationService.OrganizationServiceBillingCheckoutRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1BillingCheckoutResponse,
    OrganizationService.OrganizationServiceBillingCheckoutError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/checkout"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1BillingCheckoutRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1BillingCheckoutResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceBillingCheckoutError,
      },
      options,
    );
  }

  /**
   * Cancel Subscription
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCancelSubscriptionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCancelSubscription(
    request: OrganizationService.OrganizationServiceCancelSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceCancelSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/billing/subscription/cancel",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CancelSubscriptionRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceCancelSubscriptionError,
      },
      options,
    );
  }

  /**
   * Create AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateAiConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateAiConversation(
    request: OrganizationService.OrganizationServiceCreateAiConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateAiConversationResponse,
    OrganizationService.OrganizationServiceCreateAiConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/conversations"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CreateAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateAiConversationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateAiConversationError,
      },
      options,
    );
  }

  /**
   * Create AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateAiConversation1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateAiConversation1(
    request: OrganizationService.OrganizationServiceCreateAiConversation1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateAiConversationResponse,
    OrganizationService.OrganizationServiceCreateAiConversation1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CreateAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateAiConversationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateAiConversation1Error,
      },
      options,
    );
  }

  /**
   * Create AIMessage
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateAiMessageError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateAiMessage(
    request: OrganizationService.OrganizationServiceCreateAiMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceCreateAiMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/messages",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1CreateAiMessageRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceCreateAiMessageError,
      },
      options,
    );
  }

  /**
   * Create AIMessage
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateAiMessage1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateAiMessage1(
    request: OrganizationService.OrganizationServiceCreateAiMessage1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceCreateAiMessage1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/messages",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1CreateAiMessageRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceCreateAiMessage1Error,
      },
      options,
    );
  }

  /**
   * Create Custom Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateCustomRoleError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateCustomRole(
    request: OrganizationService.OrganizationServiceCreateCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateCustomRoleResponse,
    OrganizationService.OrganizationServiceCreateCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/custom-roles"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CreateCustomRoleRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateCustomRoleResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateCustomRoleError,
      },
      options,
    );
  }

  /**
   * Create Incident
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateIncidentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateIncident(
    request: OrganizationService.OrganizationServiceCreateIncidentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceCreateIncidentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/incidents"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceCreateIncidentError,
      },
      options,
    );
  }

  /**
   * Create Notification Config
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateNotificationConfigError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateNotificationConfig(
    request: OrganizationService.OrganizationServiceCreateNotificationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateNotificationConfigResponse,
    OrganizationService.OrganizationServiceCreateNotificationConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/notification-configs"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CreateNotificationConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateNotificationConfigResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateNotificationConfigError,
      },
      options,
    );
  }

  /**
   * Create Organization
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateOrganizationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateOrganization(
    request: OrganizationService.OrganizationServiceCreateOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateOrganizationResponse,
    OrganizationService.OrganizationServiceCreateOrganizationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CreateOrganizationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateOrganizationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateOrganizationError,
      },
      options,
    );
  }

  /**
   * Create Organization APIKey
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateOrganizationApiKeyError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateOrganizationApiKey(
    request: OrganizationService.OrganizationServiceCreateOrganizationApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateOrganizationApiKeyResponse,
    OrganizationService.OrganizationServiceCreateOrganizationApiKeyError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/apikeys"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CreateOrganizationApiKeyRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateOrganizationApiKeyResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateOrganizationApiKeyError,
      },
      options,
    );
  }

  /**
   * Create Team
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateTeamError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateTeam(
    request: OrganizationService.OrganizationServiceCreateTeamRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateTeamResponse,
    OrganizationService.OrganizationServiceCreateTeamError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1CreateTeamRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateTeamResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateTeamError,
      },
      options,
    );
  }

  /**
   * Create Workspace
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateWorkspaceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateWorkspace(
    request: OrganizationService.OrganizationServiceCreateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateWorkspaceResponse,
    OrganizationService.OrganizationServiceCreateWorkspaceError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/workspaces"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1CreateWorkspaceRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateWorkspaceResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Create Workspace APIKey
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateWorkspaceApiKeyError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateWorkspaceApiKey(
    request: OrganizationService.OrganizationServiceCreateWorkspaceApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateWorkspaceApiKeyResponse,
    OrganizationService.OrganizationServiceCreateWorkspaceApiKeyError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/workspaces/{workspace_id}/apikeys"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CreateWorkspaceApiKeyRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateWorkspaceApiKeyResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateWorkspaceApiKeyError,
      },
      options,
    );
  }

  /**
   * Create Workspace Custom Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceCreateWorkspaceCustomRoleError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceCreateWorkspaceCustomRole(
    request: OrganizationService.OrganizationServiceCreateWorkspaceCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1CreateWorkspaceCustomRoleResponse,
    OrganizationService.OrganizationServiceCreateWorkspaceCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1CreateWorkspaceCustomRoleRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1CreateWorkspaceCustomRoleResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceCreateWorkspaceCustomRoleError,
      },
      options,
    );
  }

  /**
   * Delete AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteAiConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteAiConversation(
    request: OrganizationService.OrganizationServiceDeleteAiConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteAiConversationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/conversations/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteAiConversationError,
      },
      options,
    );
  }

  /**
   * Delete AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteAiConversation1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteAiConversation1(
    request: OrganizationService.OrganizationServiceDeleteAiConversation1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteAiConversation1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteAiConversation1Error,
      },
      options,
    );
  }

  /**
   * Delete Custom Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteCustomRoleError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteCustomRole(
    request: OrganizationService.OrganizationServiceDeleteCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteCustomRoleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/custom-roles/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteCustomRoleError,
      },
      options,
    );
  }

  /**
   * Delete Kubernetes Resource
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteKubernetesResourceError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteKubernetesResource(
    request: OrganizationService.OrganizationServiceDeleteKubernetesResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceDeleteKubernetesResourceError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/instances/{instance_id}/clusters/{cluster_id}/resources/{resource_id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "cluster_id", value: request.clusterId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteKubernetesResourceError,
      },
      options,
    );
  }

  /**
   * Delete Kubernetes Resource
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteKubernetesResource1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteKubernetesResource1(
    request: OrganizationService.OrganizationServiceDeleteKubernetesResource1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceDeleteKubernetesResource1Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/instances/{instance_id}/clusters/{cluster_id}/resources/{resource_id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "cluster_id", value: request.clusterId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteKubernetesResource1Error,
      },
      options,
    );
  }

  /**
   * Delete Notification Config
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteNotificationConfigError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteNotificationConfig(
    request: OrganizationService.OrganizationServiceDeleteNotificationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceDeleteNotificationConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/notification-configs/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteNotificationConfigError,
      },
      options,
    );
  }

  /**
   * Delete Organization
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteOrganizationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteOrganization(
    request: OrganizationService.OrganizationServiceDeleteOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteOrganizationError,
      },
      options,
    );
  }

  /**
   * Delete Organization Domain
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteOrganizationDomainError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteOrganizationDomain(
    request: OrganizationService.OrganizationServiceDeleteOrganizationDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceDeleteOrganizationDomainError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/domains/{domain}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "domain", value: request.domain, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteOrganizationDomainError,
      },
      options,
    );
  }

  /**
   * Delete SSOConfiguration
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteSsoConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteSsoConfiguration(
    request: OrganizationService.OrganizationServiceDeleteSsoConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteSsoConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/sso/configuration"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteSsoConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Team
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteTeamError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteTeam(
    request: OrganizationService.OrganizationServiceDeleteTeamRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteTeamError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams/{name}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteTeamError,
      },
      options,
    );
  }

  /**
   * Delete Workspace
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteWorkspaceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteWorkspace(
    request: OrganizationService.OrganizationServiceDeleteWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceDeleteWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/workspaces/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteWorkspaceError,
      },
      options,
    );
  }

  /**
   * Delete Workspace Custom Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceDeleteWorkspaceCustomRoleError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceDeleteWorkspaceCustomRole(
    request: OrganizationService.OrganizationServiceDeleteWorkspaceCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceDeleteWorkspaceCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceDeleteWorkspaceCustomRoleError,
      },
      options,
    );
  }

  /**
   * Ensure SSOConfiguration
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceEnsureSsoConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceEnsureSsoConfiguration(
    request: OrganizationService.OrganizationServiceEnsureSsoConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1EnsureSsoConfigurationResponse,
    OrganizationService.OrganizationServiceEnsureSsoConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/sso/configuration"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1EnsureSsoConfigurationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1EnsureSsoConfigurationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceEnsureSsoConfigurationError,
      },
      options,
    );
  }

  /**
   * Get AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAiConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAiConversation(
    request: OrganizationService.OrganizationServiceGetAiConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAiConversationResponse,
    OrganizationService.OrganizationServiceGetAiConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/conversations/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAiConversationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAiConversationError,
      },
      options,
    );
  }

  /**
   * Get AIConversation Stream
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAiConversationStreamError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAiConversationStream(
    request: OrganizationService.OrganizationServiceGetAiConversationStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAiConversationStreamResponse,
    OrganizationService.OrganizationServiceGetAiConversationStreamError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/ai/conversations/{id}/messages",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAiConversationStreamResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAiConversationStreamError,
      },
      options,
    );
  }

  /**
   * Get AIConversation Stream
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAiConversationStream1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAiConversationStream1(
    request: OrganizationService.OrganizationServiceGetAiConversationStream1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAiConversationStreamResponse,
    OrganizationService.OrganizationServiceGetAiConversationStream1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/ai/conversations/{id}/messages",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAiConversationStreamResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAiConversationStream1Error,
      },
      options,
    );
  }

  /**
   * Get AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAiConversation1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAiConversation1(
    request: OrganizationService.OrganizationServiceGetAiConversation1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAiConversationResponse,
    OrganizationService.OrganizationServiceGetAiConversation1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAiConversationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAiConversation1Error,
      },
      options,
    );
  }

  /**
   * Get AIModels
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAiModelsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAiModels(
    request: OrganizationService.OrganizationServiceGetAiModelsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAiModelsResponse,
    OrganizationService.OrganizationServiceGetAiModelsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/models"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAiModelsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAiModelsError,
      },
      options,
    );
  }

  /**
   * Get AIModels
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAiModels1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAiModels1(
    request: OrganizationService.OrganizationServiceGetAiModels1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAiModelsResponse,
    OrganizationService.OrganizationServiceGetAiModels1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/models",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAiModelsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAiModels1Error,
      },
      options,
    );
  }

  /**
   * Get AIProvider Models
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAiProviderModelsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAiProviderModels(
    request: OrganizationService.OrganizationServiceGetAiProviderModelsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAiProviderModelsResponse,
    OrganizationService.OrganizationServiceGetAiProviderModelsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/provider-models/{provider}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "provider", value: request.provider, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
          { name: "apiBase", value: request.apiBase, schema: s.optional(s.string()) },
          { name: "apiKey", value: request.apiKey, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAiProviderModelsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAiProviderModelsError,
      },
      options,
    );
  }

  /**
   * Get AIProvider Models
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAiProviderModels1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAiProviderModels1(
    request: OrganizationService.OrganizationServiceGetAiProviderModels1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAiProviderModelsResponse,
    OrganizationService.OrganizationServiceGetAiProviderModels1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/provider-models/{provider}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "provider", value: request.provider, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
          { name: "apiBase", value: request.apiBase, schema: s.optional(s.string()) },
          { name: "apiKey", value: request.apiKey, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAiProviderModelsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAiProviderModels1Error,
      },
      options,
    );
  }

  /**
   * Get Audit Logs
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAuditLogsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAuditLogs(
    request: OrganizationService.OrganizationServiceGetAuditLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAuditLogsResponse,
    OrganizationService.OrganizationServiceGetAuditLogsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/audit-logs"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAuditLogsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAuditLogsError,
      },
      options,
    );
  }

  /**
   * Get Audit Logs In CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAuditLogsInCsvError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAuditLogsInCsv(
    request: OrganizationService.OrganizationServiceGetAuditLogsInCsvRequest,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceGetAuditLogsInCsvError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/csv-audit-logs"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceGetAuditLogsInCsvError,
      },
      options,
    );
  }

  /**
   * Get Available Addons
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetAvailableAddonsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetAvailableAddons(
    request: OrganizationService.OrganizationServiceGetAvailableAddonsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetAvailableAddonsResponse,
    OrganizationService.OrganizationServiceGetAvailableAddonsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/billing/{plan}/addons"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "plan", value: request.plan, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetAvailableAddonsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetAvailableAddonsError,
      },
      options,
    );
  }

  /**
   * Get Custom Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetCustomRoleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetCustomRole(
    request: OrganizationService.OrganizationServiceGetCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetCustomRoleResponse,
    OrganizationService.OrganizationServiceGetCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/custom-roles/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetCustomRoleResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetCustomRoleError,
      },
      options,
    );
  }

  /**
   * Get Customer Details
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetCustomerDetailsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetCustomerDetails(
    request: OrganizationService.OrganizationServiceGetCustomerDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetCustomerDetailsResponse,
    OrganizationService.OrganizationServiceGetCustomerDetailsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/billing/customer"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetCustomerDetailsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetCustomerDetailsError,
      },
      options,
    );
  }

  /**
   * Get Feature Statuses
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetFeatureStatusesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetFeatureStatuses(
    request: OrganizationService.OrganizationServiceGetFeatureStatusesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetFeatureStatusesResponse,
    OrganizationService.OrganizationServiceGetFeatureStatusesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/feature-statuses"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetFeatureStatusesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetFeatureStatusesError,
      },
      options,
    );
  }

  /**
   * Get Kube Vision Usage
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubeVisionUsageError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubeVisionUsage(
    request: OrganizationService.OrganizationServiceGetKubeVisionUsageRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubeVisionUsageResponse,
    OrganizationService.OrganizationServiceGetKubeVisionUsageError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/usage"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubeVisionUsageResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubeVisionUsageError,
      },
      options,
    );
  }

  /**
   * Get Kube Vision Usage To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubeVisionUsageToCsvError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubeVisionUsageToCsv(
    request: OrganizationService.OrganizationServiceGetKubeVisionUsageToCsvRequest,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceGetKubeVisionUsageToCsvError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/stream/orgs/{organization_id}/k8s/usage-csv"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceGetKubeVisionUsageToCsvError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Assistant Suggestion
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestionError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesAssistantSuggestion(
    request: OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse,
    OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestionError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/assistant-suggestion",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1GetKubernetesAssistantSuggestionRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesAssistantSuggestionResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestionError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Assistant Suggestion
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestion1Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesAssistantSuggestion1(
    request: OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestion1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse,
    OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestion1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/assistant-suggestion",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1GetKubernetesAssistantSuggestionRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesAssistantSuggestionResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesAssistantSuggestion1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Cluster Detail
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesClusterDetailError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesClusterDetail(
    request: OrganizationService.OrganizationServiceGetKubernetesClusterDetailRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesClusterDetailResponse,
    OrganizationService.OrganizationServiceGetKubernetesClusterDetailError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/instances/{instance_id}/clusters/{cluster_id}/detail",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "cluster_id", value: request.clusterId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesClusterDetailResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesClusterDetailError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Cluster Detail
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesClusterDetail1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesClusterDetail1(
    request: OrganizationService.OrganizationServiceGetKubernetesClusterDetail1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesClusterDetailResponse,
    OrganizationService.OrganizationServiceGetKubernetesClusterDetail1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/instances/{instance_id}/clusters/{cluster_id}/detail",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "cluster_id", value: request.clusterId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesClusterDetailResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesClusterDetail1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Container
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesContainerError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesContainer(
    request: OrganizationService.OrganizationServiceGetKubernetesContainerRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesContainerResponse,
    OrganizationService.OrganizationServiceGetKubernetesContainerError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/containers/{container_id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "container_id", value: request.containerId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesContainerResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesContainerError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Container
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesContainer1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesContainer1(
    request: OrganizationService.OrganizationServiceGetKubernetesContainer1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesContainerResponse,
    OrganizationService.OrganizationServiceGetKubernetesContainer1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/containers/{container_id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "container_id", value: request.containerId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesContainerResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesContainer1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Events
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesEventsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesEvents(
    request: OrganizationService.OrganizationServiceGetKubernetesEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesEventsResponse,
    OrganizationService.OrganizationServiceGetKubernetesEventsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/events",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesEventsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesEventsError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Events
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesEvents1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesEvents1(
    request: OrganizationService.OrganizationServiceGetKubernetesEvents1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesEventsResponse,
    OrganizationService.OrganizationServiceGetKubernetesEvents1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/events",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesEventsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesEvents1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Image Detail
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesImageDetailError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesImageDetail(
    request: OrganizationService.OrganizationServiceGetKubernetesImageDetailRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesImageDetailResponse,
    OrganizationService.OrganizationServiceGetKubernetesImageDetailError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/images/detail"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "imageId", value: request.imageId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesImageDetailResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesImageDetailError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Image Detail
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesImageDetail1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesImageDetail1(
    request: OrganizationService.OrganizationServiceGetKubernetesImageDetail1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesImageDetailResponse,
    OrganizationService.OrganizationServiceGetKubernetesImageDetail1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/images/detail",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "imageId", value: request.imageId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesImageDetailResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesImageDetail1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Logs
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesLogsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesLogs(
    request: OrganizationService.OrganizationServiceGetKubernetesLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesLogsResponse,
    OrganizationService.OrganizationServiceGetKubernetesLogsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/k8s/resources/{resource_id}/logs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "sinceSeconds", value: request.sinceSeconds, schema: s.optional(s.string()) },
          { name: "tailLines", value: request.tailLines, schema: s.optional(s.string()) },
          { name: "follow", value: request.follow, schema: s.optional(s.boolean()) },
          { name: "previous", value: request.previous, schema: s.optional(s.boolean()) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesLogsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesLogsError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Logs
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesLogs1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesLogs1(
    request: OrganizationService.OrganizationServiceGetKubernetesLogs1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesLogsResponse,
    OrganizationService.OrganizationServiceGetKubernetesLogs1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/resources/{resource_id}/logs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "sinceSeconds", value: request.sinceSeconds, schema: s.optional(s.string()) },
          { name: "tailLines", value: request.tailLines, schema: s.optional(s.string()) },
          { name: "follow", value: request.follow, schema: s.optional(s.boolean()) },
          { name: "previous", value: request.previous, schema: s.optional(s.boolean()) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesLogsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesLogs1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Manifest
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesManifestError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesManifest(
    request: OrganizationService.OrganizationServiceGetKubernetesManifestRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesManifestResponse,
    OrganizationService.OrganizationServiceGetKubernetesManifestError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/manifest",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesManifestResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesManifestError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Manifest
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesManifest1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesManifest1(
    request: OrganizationService.OrganizationServiceGetKubernetesManifest1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesManifestResponse,
    OrganizationService.OrganizationServiceGetKubernetesManifest1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/manifest",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesManifestResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesManifest1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Namespace Detail
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesNamespaceDetailError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesNamespaceDetail(
    request: OrganizationService.OrganizationServiceGetKubernetesNamespaceDetailRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesNamespaceDetailResponse,
    OrganizationService.OrganizationServiceGetKubernetesNamespaceDetailError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/namespaces-details/{namespace_id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "namespace_id", value: request.namespaceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesNamespaceDetailResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesNamespaceDetailError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Namespace Detail
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesNamespaceDetail1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesNamespaceDetail1(
    request: OrganizationService.OrganizationServiceGetKubernetesNamespaceDetail1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesNamespaceDetailResponse,
    OrganizationService.OrganizationServiceGetKubernetesNamespaceDetail1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/namespaces-details/{namespace_id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "namespace_id", value: request.namespaceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesNamespaceDetailResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesNamespaceDetail1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Node
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesNodeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesNode(
    request: OrganizationService.OrganizationServiceGetKubernetesNodeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesNodeResponse,
    OrganizationService.OrganizationServiceGetKubernetesNodeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/nodes/{node_id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "node_id", value: request.nodeId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesNodeResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesNodeError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Node
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesNode1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesNode1(
    request: OrganizationService.OrganizationServiceGetKubernetesNode1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesNodeResponse,
    OrganizationService.OrganizationServiceGetKubernetesNode1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/nodes/{node_id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "node_id", value: request.nodeId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesNodeResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesNode1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Pod
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesPodError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesPod(
    request: OrganizationService.OrganizationServiceGetKubernetesPodRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesPodResponse,
    OrganizationService.OrganizationServiceGetKubernetesPodError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/pods/{pod_id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "pod_id", value: request.podId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesPodResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesPodError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Pod
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesPod1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesPod1(
    request: OrganizationService.OrganizationServiceGetKubernetesPod1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesPodResponse,
    OrganizationService.OrganizationServiceGetKubernetesPod1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/pods/{pod_id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "pod_id", value: request.podId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesPodResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesPod1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Resource Detail
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesResourceDetailError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesResourceDetail(
    request: OrganizationService.OrganizationServiceGetKubernetesResourceDetailRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesResourceDetailResponse,
    OrganizationService.OrganizationServiceGetKubernetesResourceDetailError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/detail",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesResourceDetailResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesResourceDetailError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Resource Detail
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesResourceDetail1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesResourceDetail1(
    request: OrganizationService.OrganizationServiceGetKubernetesResourceDetail1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesResourceDetailResponse,
    OrganizationService.OrganizationServiceGetKubernetesResourceDetail1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/detail",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesResourceDetailResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesResourceDetail1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Resource Diff
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesResourceDiffError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesResourceDiff(
    request: OrganizationService.OrganizationServiceGetKubernetesResourceDiffRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesResourceDiffResponse,
    OrganizationService.OrganizationServiceGetKubernetesResourceDiffError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/diff"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesResourceDiffResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesResourceDiffError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Resource Diff
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesResourceDiff1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesResourceDiff1(
    request: OrganizationService.OrganizationServiceGetKubernetesResourceDiff1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesResourceDiffResponse,
    OrganizationService.OrganizationServiceGetKubernetesResourceDiff1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/diff",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesResourceDiffResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesResourceDiff1Error,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Summary
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesSummaryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesSummary(
    request: OrganizationService.OrganizationServiceGetKubernetesSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesSummaryResponse,
    OrganizationService.OrganizationServiceGetKubernetesSummaryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/summary"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesSummaryResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesSummaryError,
      },
      options,
    );
  }

  /**
   * Get Kubernetes Summary
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetKubernetesSummary1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetKubernetesSummary1(
    request: OrganizationService.OrganizationServiceGetKubernetesSummary1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetKubernetesSummaryResponse,
    OrganizationService.OrganizationServiceGetKubernetesSummary1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/summary",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetKubernetesSummaryResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetKubernetesSummary1Error,
      },
      options,
    );
  }

  /**
   * Get Notification Config
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetNotificationConfigError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetNotificationConfig(
    request: OrganizationService.OrganizationServiceGetNotificationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetNotificationConfigResponse,
    OrganizationService.OrganizationServiceGetNotificationConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/notification-configs/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetNotificationConfigResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetNotificationConfigError,
      },
      options,
    );
  }

  /**
   * Get Notification Delivery History Detail
   *
   * @returns OK
   *
   * @throws {@link
   * OrganizationService.OrganizationServiceGetNotificationDeliveryHistoryDetailError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetNotificationDeliveryHistoryDetail(
    request: OrganizationService.OrganizationServiceGetNotificationDeliveryHistoryDetailRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetNotificationDeliveryHistoryDetailResponse,
    OrganizationService.OrganizationServiceGetNotificationDeliveryHistoryDetailError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/notification-configs/{config_id}/delivery-history/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "config_id", value: request.configId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: akuityOrganizationV1GetNotificationDeliveryHistoryDetailResponseSchema,
        },
        errorFactory: OrganizationService.OrganizationServiceGetNotificationDeliveryHistoryDetailError,
      },
      options,
    );
  }

  /**
   * Get OIDCMap
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetOidcMapError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetOidcMap(
    request: OrganizationService.OrganizationServiceGetOidcMapRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetOidcMapResponse,
    OrganizationService.OrganizationServiceGetOidcMapError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/oidc-map"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetOidcMapResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetOidcMapError,
      },
      options,
    );
  }

  /**
   * Get Organization
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetOrganizationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetOrganization(
    request: OrganizationService.OrganizationServiceGetOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetOrganizationResponse,
    OrganizationService.OrganizationServiceGetOrganizationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          {
            name: "idType",
            value: request.idType,
            schema: s.optional(s.lazy(() => akuityTypesIdV1TypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetOrganizationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetOrganizationError,
      },
      options,
    );
  }

  /**
   * Get Organization Permissions
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetOrganizationPermissionsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetOrganizationPermissions(
    request: OrganizationService.OrganizationServiceGetOrganizationPermissionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetOrganizationPermissionsResponse,
    OrganizationService.OrganizationServiceGetOrganizationPermissionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/permissions"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetOrganizationPermissionsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetOrganizationPermissionsError,
      },
      options,
    );
  }

  /**
   * Get SSOConfiguration
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetSsoConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetSsoConfiguration(
    request: OrganizationService.OrganizationServiceGetSsoConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetSsoConfigurationResponse,
    OrganizationService.OrganizationServiceGetSsoConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/sso/configuration"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetSsoConfigurationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetSsoConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Team
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetTeamError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetTeam(
    request: OrganizationService.OrganizationServiceGetTeamRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityOrganizationV1GetTeamResponse, OrganizationService.OrganizationServiceGetTeamError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams/{name}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetTeamResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetTeamError,
      },
      options,
    );
  }

  /**
   * Get Team Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetTeamMemberError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetTeamMember(
    request: OrganizationService.OrganizationServiceGetTeamMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetTeamMemberResponse,
    OrganizationService.OrganizationServiceGetTeamMemberError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams/{team_name}/members/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "team_name", value: request.teamName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetTeamMemberResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetTeamMemberError,
      },
      options,
    );
  }

  /**
   * Get Team OIDCMap
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetTeamOidcMapError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetTeamOidcMap(
    request: OrganizationService.OrganizationServiceGetTeamOidcMapRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetTeamOidcMapResponse,
    OrganizationService.OrganizationServiceGetTeamOidcMapError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/teams-oidc-map"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetTeamOidcMapResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetTeamOidcMapError,
      },
      options,
    );
  }

  /**
   * Get User Role In Organization
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetUserRoleInOrganizationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetUserRoleInOrganization(
    request: OrganizationService.OrganizationServiceGetUserRoleInOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetUserRoleInOrganizationResponse,
    OrganizationService.OrganizationServiceGetUserRoleInOrganizationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/role"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetUserRoleInOrganizationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetUserRoleInOrganizationError,
      },
      options,
    );
  }

  /**
   * Get Workspace
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetWorkspaceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetWorkspace(
    request: OrganizationService.OrganizationServiceGetWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetWorkspaceResponse,
    OrganizationService.OrganizationServiceGetWorkspaceError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/workspaces/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetWorkspaceResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetWorkspaceError,
      },
      options,
    );
  }

  /**
   * Get Workspace Custom Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetWorkspaceCustomRoleError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetWorkspaceCustomRole(
    request: OrganizationService.OrganizationServiceGetWorkspaceCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetWorkspaceCustomRoleResponse,
    OrganizationService.OrganizationServiceGetWorkspaceCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetWorkspaceCustomRoleResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetWorkspaceCustomRoleError,
      },
      options,
    );
  }

  /**
   * Get Workspace Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceGetWorkspaceMemberError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceGetWorkspaceMember(
    request: OrganizationService.OrganizationServiceGetWorkspaceMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1GetWorkspaceMemberResponse,
    OrganizationService.OrganizationServiceGetWorkspaceMemberError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1GetWorkspaceMemberResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceGetWorkspaceMemberError,
      },
      options,
    );
  }

  /**
   * Invite Members
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceInviteMembersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceInviteMembers(
    request: OrganizationService.OrganizationServiceInviteMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceInviteMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/members/invite"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1InviteMembersRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceInviteMembersError,
      },
      options,
    );
  }

  /**
   * Join Organization
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceJoinOrganizationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceJoinOrganization(
    request: OrganizationService.OrganizationServiceJoinOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1JoinOrganizationResponse,
    OrganizationService.OrganizationServiceJoinOrganizationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/join"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1JoinOrganizationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceJoinOrganizationError,
      },
      options,
    );
  }

  /**
   * List AIConversation Suggestions
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAiConversationSuggestionsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAiConversationSuggestions(
    request: OrganizationService.OrganizationServiceListAiConversationSuggestionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAiConversationSuggestionsResponse,
    OrganizationService.OrganizationServiceListAiConversationSuggestionsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/suggestions",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1ListAiConversationSuggestionsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListAiConversationSuggestionsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListAiConversationSuggestionsError,
      },
      options,
    );
  }

  /**
   * List AIConversation Suggestions
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAiConversationSuggestions1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAiConversationSuggestions1(
    request: OrganizationService.OrganizationServiceListAiConversationSuggestions1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAiConversationSuggestionsResponse,
    OrganizationService.OrganizationServiceListAiConversationSuggestions1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/suggestions",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1ListAiConversationSuggestionsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListAiConversationSuggestionsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListAiConversationSuggestions1Error,
      },
      options,
    );
  }

  /**
   * List AIConversations
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAiConversationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAiConversations(
    request: OrganizationService.OrganizationServiceListAiConversationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAiConversationsResponse,
    OrganizationService.OrganizationServiceListAiConversationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/conversations"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "incidentOnly", value: request.incidentOnly, schema: s.optional(s.boolean()) },
          {
            name: "incidentStatus",
            value: request.incidentStatus,
            schema: s.optional(s.lazy(() => akuityOrganizationV1IncidentStatusSchema)),
          },
          { name: "application", value: request.application, schema: s.optional(s.string()) },
          { name: "namespace", value: request.namespace, schema: s.optional(s.string()) },
          { name: "titleContains", value: request.titleContains, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "kargoProject", value: request.kargoProject, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
          { name: "scheduledTaskOnly", value: request.scheduledTaskOnly, schema: s.optional(s.boolean()) },
          {
            name: "scheduledTaskStatus",
            value: request.scheduledTaskStatus,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ScheduledTaskStatusSchema)),
          },
          { name: "startTime", value: request.startTime, schema: s.optional(s.string()) },
          { name: "endTime", value: request.endTime, schema: s.optional(s.string()) },
          {
            name: "hasUserInteractions",
            value: request.hasUserInteractions,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListAiConversationsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListAiConversationsError,
      },
      options,
    );
  }

  /**
   * List AIConversations
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAiConversations1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAiConversations1(
    request: OrganizationService.OrganizationServiceListAiConversations1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAiConversationsResponse,
    OrganizationService.OrganizationServiceListAiConversations1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "incidentOnly", value: request.incidentOnly, schema: s.optional(s.boolean()) },
          {
            name: "incidentStatus",
            value: request.incidentStatus,
            schema: s.optional(s.lazy(() => akuityOrganizationV1IncidentStatusSchema)),
          },
          { name: "application", value: request.application, schema: s.optional(s.string()) },
          { name: "namespace", value: request.namespace, schema: s.optional(s.string()) },
          { name: "titleContains", value: request.titleContains, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "kargoProject", value: request.kargoProject, schema: s.optional(s.string()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
          { name: "scheduledTaskOnly", value: request.scheduledTaskOnly, schema: s.optional(s.boolean()) },
          {
            name: "scheduledTaskStatus",
            value: request.scheduledTaskStatus,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ScheduledTaskStatusSchema)),
          },
          { name: "startTime", value: request.startTime, schema: s.optional(s.string()) },
          { name: "endTime", value: request.endTime, schema: s.optional(s.string()) },
          {
            name: "hasUserInteractions",
            value: request.hasUserInteractions,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListAiConversationsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListAiConversations1Error,
      },
      options,
    );
  }

  /**
   * List AITools
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAiToolsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAiTools(
    request: OrganizationService.OrganizationServiceListAiToolsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAiToolsResponse,
    OrganizationService.OrganizationServiceListAiToolsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/tools"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListAiToolsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListAiToolsError,
      },
      options,
    );
  }

  /**
   * List AITools
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAiTools1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAiTools1(
    request: OrganizationService.OrganizationServiceListAiTools1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAiToolsResponse,
    OrganizationService.OrganizationServiceListAiTools1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/tools",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListAiToolsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListAiTools1Error,
      },
      options,
    );
  }

  /**
   * List Argo CDApplications
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListArgoCdApplicationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListArgoCdApplications(
    request: OrganizationService.OrganizationServiceListArgoCdApplicationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListArgoCdApplicationsResponse,
    OrganizationService.OrganizationServiceListArgoCdApplicationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/applications"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          {
            name: "filler",
            value: request.filler,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ApplicationFillerSchema)),
          },
          {
            name: "clusterLabelSelector",
            value: request.clusterLabelSelector,
            schema: s.optional(s.string()),
          },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          {
            name: "groupBy",
            value: request.groupBy,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1ApplicationGroupBySchema))),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListArgoCdApplicationsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListArgoCdApplicationsError,
      },
      options,
    );
  }

  /**
   * List Argo CDApplications
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListArgoCdApplications1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListArgoCdApplications1(
    request: OrganizationService.OrganizationServiceListArgoCdApplications1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListArgoCdApplicationsResponse,
    OrganizationService.OrganizationServiceListArgoCdApplications1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/applications",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          {
            name: "filler",
            value: request.filler,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ApplicationFillerSchema)),
          },
          {
            name: "clusterLabelSelector",
            value: request.clusterLabelSelector,
            schema: s.optional(s.string()),
          },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          {
            name: "groupBy",
            value: request.groupBy,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1ApplicationGroupBySchema))),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListArgoCdApplicationsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListArgoCdApplications1Error,
      },
      options,
    );
  }

  /**
   * List Argocd Instances Quota
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListArgocdInstancesQuotaError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListArgocdInstancesQuota(
    request: OrganizationService.OrganizationServiceListArgocdInstancesQuotaRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListArgocdInstancesQuotaResponse,
    OrganizationService.OrganizationServiceListArgocdInstancesQuotaError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/instances/quota"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListArgocdInstancesQuotaResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListArgocdInstancesQuotaError,
      },
      options,
    );
  }

  /**
   * List Audit Logs Archives
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAuditLogsArchivesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAuditLogsArchives(
    request: OrganizationService.OrganizationServiceListAuditLogsArchivesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAuditLogsArchivesResponse,
    OrganizationService.OrganizationServiceListAuditLogsArchivesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/audit-logs-archives"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListAuditLogsArchivesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListAuditLogsArchivesError,
      },
      options,
    );
  }

  /**
   * List Authenticated User Organizations
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAuthenticatedUserOrganizationsError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAuthenticatedUserOrganizations(
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAuthenticatedUserOrganizationsResponse,
    OrganizationService.OrganizationServiceListAuthenticatedUserOrganizationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: akuityOrganizationV1ListAuthenticatedUserOrganizationsResponseSchema,
        },
        errorFactory: OrganizationService.OrganizationServiceListAuthenticatedUserOrganizationsError,
      },
      options,
    );
  }

  /**
   * List Available Plans
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListAvailablePlansError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListAvailablePlans(
    request: OrganizationService.OrganizationServiceListAvailablePlansRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListAvailablePlansResponse,
    OrganizationService.OrganizationServiceListAvailablePlansError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/billing/plans"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [{ name: "id", value: request.id, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListAvailablePlansResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListAvailablePlansError,
      },
      options,
    );
  }

  /**
   * List Custom Roles
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListCustomRolesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListCustomRoles(
    request: OrganizationService.OrganizationServiceListCustomRolesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListCustomRolesResponse,
    OrganizationService.OrganizationServiceListCustomRolesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/custom-roles"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListCustomRolesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListCustomRolesError,
      },
      options,
    );
  }

  /**
   * List Kargo Instances Quota
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKargoInstancesQuotaError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKargoInstancesQuota(
    request: OrganizationService.OrganizationServiceListKargoInstancesQuotaRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKargoInstancesQuotaResponse,
    OrganizationService.OrganizationServiceListKargoInstancesQuotaError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo-instances/quota"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKargoInstancesQuotaResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKargoInstancesQuotaError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Audit Logs
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesAuditLogsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesAuditLogs(
    request: OrganizationService.OrganizationServiceListKubernetesAuditLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesAuditLogsResponse,
    OrganizationService.OrganizationServiceListKubernetesAuditLogsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/audit-logs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "actorId", value: request.actorId, schema: s.optional(s.array(s.string())) },
          { name: "action", value: request.action, schema: s.optional(s.array(s.string())) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesAuditLogsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesAuditLogsError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Audit Logs
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesAuditLogs1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesAuditLogs1(
    request: OrganizationService.OrganizationServiceListKubernetesAuditLogs1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesAuditLogsResponse,
    OrganizationService.OrganizationServiceListKubernetesAuditLogs1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/audit-logs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "actorId", value: request.actorId, schema: s.optional(s.array(s.string())) },
          { name: "action", value: request.action, schema: s.optional(s.array(s.string())) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesAuditLogsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesAuditLogs1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Containers
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesContainersError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesContainers(
    request: OrganizationService.OrganizationServiceListKubernetesContainersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesContainersResponse,
    OrganizationService.OrganizationServiceListKubernetesContainersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/containers"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "podId", value: request.podId, schema: s.optional(s.string()) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "image", value: request.image, schema: s.optional(s.string()) },
          { name: "imageTag", value: request.imageTag, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ContainerStatusSchema)),
          },
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ContainerTypeSchema)),
          },
          { name: "imageDigest", value: request.imageDigest, schema: s.optional(s.string()) },
          { name: "namespace", value: request.namespace, schema: s.optional(s.string()) },
          { name: "podName", value: request.podName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesContainersResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesContainersError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Containers To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesContainersToCsvError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesContainersToCsv(
    request: OrganizationService.OrganizationServiceListKubernetesContainersToCsvRequest,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesContainersToCsvError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/stream/orgs/{organization_id}/k8s/containers-csv"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "podId", value: request.podId, schema: s.optional(s.string()) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "image", value: request.image, schema: s.optional(s.string()) },
          { name: "imageTag", value: request.imageTag, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ContainerStatusSchema)),
          },
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ContainerTypeSchema)),
          },
          { name: "imageDigest", value: request.imageDigest, schema: s.optional(s.string()) },
          { name: "namespace", value: request.namespace, schema: s.optional(s.string()) },
          { name: "podName", value: request.podName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesContainersToCsvError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Containers To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesContainersToCsv1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesContainersToCsv1(
    request: OrganizationService.OrganizationServiceListKubernetesContainersToCsv1Request,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesContainersToCsv1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/containers-csv",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "podId", value: request.podId, schema: s.optional(s.string()) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "image", value: request.image, schema: s.optional(s.string()) },
          { name: "imageTag", value: request.imageTag, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ContainerStatusSchema)),
          },
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ContainerTypeSchema)),
          },
          { name: "imageDigest", value: request.imageDigest, schema: s.optional(s.string()) },
          { name: "namespace", value: request.namespace, schema: s.optional(s.string()) },
          { name: "podName", value: request.podName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesContainersToCsv1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Containers
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesContainers1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesContainers1(
    request: OrganizationService.OrganizationServiceListKubernetesContainers1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesContainersResponse,
    OrganizationService.OrganizationServiceListKubernetesContainers1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/containers",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "podId", value: request.podId, schema: s.optional(s.string()) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "image", value: request.image, schema: s.optional(s.string()) },
          { name: "imageTag", value: request.imageTag, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ContainerStatusSchema)),
          },
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => akuityOrganizationV1ContainerTypeSchema)),
          },
          { name: "imageDigest", value: request.imageDigest, schema: s.optional(s.string()) },
          { name: "namespace", value: request.namespace, schema: s.optional(s.string()) },
          { name: "podName", value: request.podName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesContainersResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesContainers1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Deprecated APIs
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesDeprecatedApIs(
    request: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse,
    OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/deprecated-apis"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "apiVersionContains", value: request.apiVersionContains, schema: s.optional(s.string()) },
          {
            name: "severity",
            value: request.severity,
            schema: s.optional(s.lazy(() => akuityTypesK8Sv1DeprecatedInfoSeveritySchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesDeprecatedApIsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Deprecated APIs To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsvError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesDeprecatedApIsToCsv(
    request: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsvRequest,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsvError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/stream/orgs/{organization_id}/k8s/deprecated-apis-csv"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "apiVersionContains", value: request.apiVersionContains, schema: s.optional(s.string()) },
          {
            name: "severity",
            value: request.severity,
            schema: s.optional(s.lazy(() => akuityTypesK8Sv1DeprecatedInfoSeveritySchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsvError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Deprecated APIs To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsv1Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesDeprecatedApIsToCsv1(
    request: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsv1Request,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsv1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/deprecated-apis-csv",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "apiVersionContains", value: request.apiVersionContains, schema: s.optional(s.string()) },
          {
            name: "severity",
            value: request.severity,
            schema: s.optional(s.lazy(() => akuityTypesK8Sv1DeprecatedInfoSeveritySchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIsToCsv1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Deprecated APIs
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesDeprecatedApIs1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesDeprecatedApIs1(
    request: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIs1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse,
    OrganizationService.OrganizationServiceListKubernetesDeprecatedApIs1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/deprecated-apis",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "apiVersionContains", value: request.apiVersionContains, schema: s.optional(s.string()) },
          {
            name: "severity",
            value: request.severity,
            schema: s.optional(s.lazy(() => akuityTypesK8Sv1DeprecatedInfoSeveritySchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesDeprecatedApIsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesDeprecatedApIs1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Enabled Clusters
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesEnabledClustersError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesEnabledClusters(
    request: OrganizationService.OrganizationServiceListKubernetesEnabledClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesEnabledClustersResponse,
    OrganizationService.OrganizationServiceListKubernetesEnabledClustersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/clusters"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "hasDeprecatedApis", value: request.hasDeprecatedApis, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesEnabledClustersResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesEnabledClustersError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Enabled Clusters
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesEnabledClusters1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesEnabledClusters1(
    request: OrganizationService.OrganizationServiceListKubernetesEnabledClusters1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesEnabledClustersResponse,
    OrganizationService.OrganizationServiceListKubernetesEnabledClusters1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/clusters",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "hasDeprecatedApis", value: request.hasDeprecatedApis, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesEnabledClustersResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesEnabledClusters1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Images
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesImagesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesImages(
    request: OrganizationService.OrganizationServiceListKubernetesImagesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesImagesResponse,
    OrganizationService.OrganizationServiceListKubernetesImagesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/images"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "digest", value: request.digest, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesImagesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesImagesError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Images To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesImagesToCsvError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesImagesToCsv(
    request: OrganizationService.OrganizationServiceListKubernetesImagesToCsvRequest,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesImagesToCsvError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/stream/orgs/{organization_id}/k8s/images-csv"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "digest", value: request.digest, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesImagesToCsvError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Images To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesImagesToCsv1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesImagesToCsv1(
    request: OrganizationService.OrganizationServiceListKubernetesImagesToCsv1Request,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesImagesToCsv1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/images-csv",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "digest", value: request.digest, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesImagesToCsv1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Images
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesImages1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesImages1(
    request: OrganizationService.OrganizationServiceListKubernetesImages1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesImagesResponse,
    OrganizationService.OrganizationServiceListKubernetesImages1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/images",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "digest", value: request.digest, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesImagesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesImages1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Namespaces
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesNamespacesError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesNamespaces(
    request: OrganizationService.OrganizationServiceListKubernetesNamespacesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesNamespacesResponse,
    OrganizationService.OrganizationServiceListKubernetesNamespacesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/namespaces"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "nodeName", value: request.nodeName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesNamespacesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesNamespacesError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Namespaces Details
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesNamespacesDetailsError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesNamespacesDetails(
    request: OrganizationService.OrganizationServiceListKubernetesNamespacesDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse,
    OrganizationService.OrganizationServiceListKubernetesNamespacesDetailsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/namespaces-details"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          {
            name: "groupBy",
            value: request.groupBy,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1NamespaceGroupBySchema))),
          },
          {
            name: "filler",
            value: request.filler,
            schema: s.optional(s.lazy(() => akuityOrganizationV1NamespaceFillerSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesNamespacesDetailsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesNamespacesDetailsError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Namespaces Details
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesNamespacesDetails1Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesNamespacesDetails1(
    request: OrganizationService.OrganizationServiceListKubernetesNamespacesDetails1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse,
    OrganizationService.OrganizationServiceListKubernetesNamespacesDetails1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/namespaces-details",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          {
            name: "groupBy",
            value: request.groupBy,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1NamespaceGroupBySchema))),
          },
          {
            name: "filler",
            value: request.filler,
            schema: s.optional(s.lazy(() => akuityOrganizationV1NamespaceFillerSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesNamespacesDetailsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesNamespacesDetails1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Namespaces
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesNamespaces1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesNamespaces1(
    request: OrganizationService.OrganizationServiceListKubernetesNamespaces1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesNamespacesResponse,
    OrganizationService.OrganizationServiceListKubernetesNamespaces1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/namespaces",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "nodeName", value: request.nodeName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesNamespacesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesNamespaces1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Nodes
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesNodesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesNodes(
    request: OrganizationService.OrganizationServiceListKubernetesNodesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesNodesResponse,
    OrganizationService.OrganizationServiceListKubernetesNodesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/nodes"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          {
            name: "groupBy",
            value: request.groupBy,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1NodeGroupBySchema))),
          },
          {
            name: "filler",
            value: request.filler,
            schema: s.optional(s.lazy(() => akuityOrganizationV1NodeFillerSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesNodesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesNodesError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Nodes
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesNodes1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesNodes1(
    request: OrganizationService.OrganizationServiceListKubernetesNodes1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesNodesResponse,
    OrganizationService.OrganizationServiceListKubernetesNodes1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/nodes",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          {
            name: "groupBy",
            value: request.groupBy,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1NodeGroupBySchema))),
          },
          {
            name: "filler",
            value: request.filler,
            schema: s.optional(s.lazy(() => akuityOrganizationV1NodeFillerSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesNodesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesNodes1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Pods
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesPodsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesPods(
    request: OrganizationService.OrganizationServiceListKubernetesPodsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesPodsResponse,
    OrganizationService.OrganizationServiceListKubernetesPodsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/pods"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          {
            name: "groupBy",
            value: request.groupBy,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1PodGroupBySchema))),
          },
          {
            name: "filler",
            value: request.filler,
            schema: s.optional(s.lazy(() => akuityOrganizationV1PodFillerSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesPodsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesPodsError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Pods
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesPods1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesPods1(
    request: OrganizationService.OrganizationServiceListKubernetesPods1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesPodsResponse,
    OrganizationService.OrganizationServiceListKubernetesPods1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/pods",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          {
            name: "groupBy",
            value: request.groupBy,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1PodGroupBySchema))),
          },
          {
            name: "filler",
            value: request.filler,
            schema: s.optional(s.lazy(() => akuityOrganizationV1PodFillerSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesPodsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesPods1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Resource Types
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesResourceTypesError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesResourceTypes(
    request: OrganizationService.OrganizationServiceListKubernetesResourceTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesResourceTypesResponse,
    OrganizationService.OrganizationServiceListKubernetesResourceTypesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/resource-types"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [{ name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesResourceTypesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesResourceTypesError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Resource Types
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesResourceTypes1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesResourceTypes1(
    request: OrganizationService.OrganizationServiceListKubernetesResourceTypes1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesResourceTypesResponse,
    OrganizationService.OrganizationServiceListKubernetesResourceTypes1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resource-types",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [{ name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesResourceTypesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesResourceTypes1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Resources
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesResourcesError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesResources(
    request: OrganizationService.OrganizationServiceListKubernetesResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesResourcesResponse,
    OrganizationService.OrganizationServiceListKubernetesResourcesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/resources"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "namespaces", value: request.namespaces, schema: s.optional(s.array(s.string())) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "ownerId", value: request.ownerId, schema: s.optional(s.string()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "where", value: request.where, schema: s.optional(s.string()) },
          {
            name: "hasDeletionTimestamp",
            value: request.hasDeletionTimestamp,
            schema: s.optional(s.boolean()),
          },
          { name: "treeView", value: request.treeView, schema: s.optional(s.boolean()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          {
            name: "treeViewNameContains",
            value: request.treeViewNameContains,
            schema: s.optional(s.string()),
          },
          {
            name: "treeViewResourceKinds",
            value: request.treeViewResourceKinds,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "treeViewHealthStatuses",
            value: request.treeViewHealthStatuses,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1HealthStatusSchema))),
          },
          {
            name: "healthStatuses",
            value: request.healthStatuses,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1HealthStatusSchema))),
          },
          { name: "labels", value: request.labels, schema: s.optional(s.array(s.string())) },
          { name: "annotations", value: request.annotations, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesResourcesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesResourcesError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Resources To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesResourcesToCsvError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesResourcesToCsv(
    request: OrganizationService.OrganizationServiceListKubernetesResourcesToCsvRequest,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesResourcesToCsvError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/stream/orgs/{organization_id}/k8s/resources-csv"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "namespaces", value: request.namespaces, schema: s.optional(s.array(s.string())) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "ownerId", value: request.ownerId, schema: s.optional(s.string()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "where", value: request.where, schema: s.optional(s.string()) },
          {
            name: "hasDeletionTimestamp",
            value: request.hasDeletionTimestamp,
            schema: s.optional(s.boolean()),
          },
          { name: "treeView", value: request.treeView, schema: s.optional(s.boolean()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          {
            name: "treeViewNameContains",
            value: request.treeViewNameContains,
            schema: s.optional(s.string()),
          },
          {
            name: "treeViewResourceKinds",
            value: request.treeViewResourceKinds,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "treeViewHealthStatuses",
            value: request.treeViewHealthStatuses,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1HealthStatusSchema))),
          },
          {
            name: "healthStatuses",
            value: request.healthStatuses,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1HealthStatusSchema))),
          },
          { name: "labels", value: request.labels, schema: s.optional(s.array(s.string())) },
          { name: "annotations", value: request.annotations, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesResourcesToCsvError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Resources To CSV
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesResourcesToCsv1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesResourcesToCsv1(
    request: OrganizationService.OrganizationServiceListKubernetesResourcesToCsv1Request,
    options?: RequestOptions,
  ): ApiPromise<string, OrganizationService.OrganizationServiceListKubernetesResourcesToCsv1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/stream/orgs/{organization_id}/k8s/resources-csv",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "namespaces", value: request.namespaces, schema: s.optional(s.array(s.string())) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "ownerId", value: request.ownerId, schema: s.optional(s.string()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "where", value: request.where, schema: s.optional(s.string()) },
          {
            name: "hasDeletionTimestamp",
            value: request.hasDeletionTimestamp,
            schema: s.optional(s.boolean()),
          },
          { name: "treeView", value: request.treeView, schema: s.optional(s.boolean()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          {
            name: "treeViewNameContains",
            value: request.treeViewNameContains,
            schema: s.optional(s.string()),
          },
          {
            name: "treeViewResourceKinds",
            value: request.treeViewResourceKinds,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "treeViewHealthStatuses",
            value: request.treeViewHealthStatuses,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1HealthStatusSchema))),
          },
          {
            name: "healthStatuses",
            value: request.healthStatuses,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1HealthStatusSchema))),
          },
          { name: "labels", value: request.labels, schema: s.optional(s.array(s.string())) },
          { name: "annotations", value: request.annotations, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesResourcesToCsv1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Resources
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesResources1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesResources1(
    request: OrganizationService.OrganizationServiceListKubernetesResources1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesResourcesResponse,
    OrganizationService.OrganizationServiceListKubernetesResources1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "namespaces", value: request.namespaces, schema: s.optional(s.array(s.string())) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "ownerId", value: request.ownerId, schema: s.optional(s.string()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "where", value: request.where, schema: s.optional(s.string()) },
          {
            name: "hasDeletionTimestamp",
            value: request.hasDeletionTimestamp,
            schema: s.optional(s.boolean()),
          },
          { name: "treeView", value: request.treeView, schema: s.optional(s.boolean()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          {
            name: "treeViewNameContains",
            value: request.treeViewNameContains,
            schema: s.optional(s.string()),
          },
          {
            name: "treeViewResourceKinds",
            value: request.treeViewResourceKinds,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "treeViewHealthStatuses",
            value: request.treeViewHealthStatuses,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1HealthStatusSchema))),
          },
          {
            name: "healthStatuses",
            value: request.healthStatuses,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1HealthStatusSchema))),
          },
          { name: "labels", value: request.labels, schema: s.optional(s.array(s.string())) },
          { name: "annotations", value: request.annotations, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesResourcesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesResources1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Timeline Events
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesTimelineEventsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesTimelineEvents(
    request: OrganizationService.OrganizationServiceListKubernetesTimelineEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesTimelineEventsResponse,
    OrganizationService.OrganizationServiceListKubernetesTimelineEventsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/timeline-events"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "namespaces", value: request.namespaces, schema: s.optional(s.array(s.string())) },
          {
            name: "timelineResourceIds",
            value: request.timelineResourceIds,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "applicationNames",
            value: request.applicationNames,
            schema: s.optional(s.array(s.string())),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesTimelineEventsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesTimelineEventsError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Timeline Events
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesTimelineEvents1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesTimelineEvents1(
    request: OrganizationService.OrganizationServiceListKubernetesTimelineEvents1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesTimelineEventsResponse,
    OrganizationService.OrganizationServiceListKubernetesTimelineEvents1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/timeline-events",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "namespaces", value: request.namespaces, schema: s.optional(s.array(s.string())) },
          {
            name: "timelineResourceIds",
            value: request.timelineResourceIds,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "applicationNames",
            value: request.applicationNames,
            schema: s.optional(s.array(s.string())),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesTimelineEventsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesTimelineEvents1Error,
      },
      options,
    );
  }

  /**
   * List Kubernetes Timeline Resources
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesTimelineResourcesError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesTimelineResources(
    request: OrganizationService.OrganizationServiceListKubernetesTimelineResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesTimelineResourcesResponse,
    OrganizationService.OrganizationServiceListKubernetesTimelineResourcesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/timeline-resources"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "namespaces", value: request.namespaces, schema: s.optional(s.array(s.string())) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesTimelineResourcesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesTimelineResourcesError,
      },
      options,
    );
  }

  /**
   * List Kubernetes Timeline Resources
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListKubernetesTimelineResources1Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListKubernetesTimelineResources1(
    request: OrganizationService.OrganizationServiceListKubernetesTimelineResources1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListKubernetesTimelineResourcesResponse,
    OrganizationService.OrganizationServiceListKubernetesTimelineResources1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/timeline-resources",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterIds", value: request.clusterIds, schema: s.optional(s.array(s.string())) },
          { name: "namespaces", value: request.namespaces, schema: s.optional(s.array(s.string())) },
          { name: "group", value: request.group, schema: s.optional(s.string()) },
          { name: "kind", value: request.kind, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListKubernetesTimelineResourcesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListKubernetesTimelineResources1Error,
      },
      options,
    );
  }

  /**
   * List Notification Configs
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListNotificationConfigsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListNotificationConfigs(
    request: OrganizationService.OrganizationServiceListNotificationConfigsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListNotificationConfigsResponse,
    OrganizationService.OrganizationServiceListNotificationConfigsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/notification-configs"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.string()) },
          {
            name: "deliveryMethods",
            value: request.deliveryMethods,
            schema: s.optional(s.array(s.lazy(() => akuityOrganizationV1DeliveryMethodSchema))),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListNotificationConfigsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListNotificationConfigsError,
      },
      options,
    );
  }

  /**
   * List Notification Delivery History
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListNotificationDeliveryHistoryError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListNotificationDeliveryHistory(
    request: OrganizationService.OrganizationServiceListNotificationDeliveryHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListNotificationDeliveryHistoryResponse,
    OrganizationService.OrganizationServiceListNotificationDeliveryHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/notification-configs/{id}/delivery-history",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListNotificationDeliveryHistoryResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListNotificationDeliveryHistoryError,
      },
      options,
    );
  }

  /**
   * List Organization APIKeys
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListOrganizationApiKeysError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListOrganizationApiKeys(
    request: OrganizationService.OrganizationServiceListOrganizationApiKeysRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListOrganizationApiKeysResponse,
    OrganizationService.OrganizationServiceListOrganizationApiKeysError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/apikeys"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListOrganizationApiKeysResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListOrganizationApiKeysError,
      },
      options,
    );
  }

  /**
   * List Organization Domains
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListOrganizationDomainsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListOrganizationDomains(
    request: OrganizationService.OrganizationServiceListOrganizationDomainsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListOrganizationDomainsResponse,
    OrganizationService.OrganizationServiceListOrganizationDomainsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/domains"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListOrganizationDomainsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListOrganizationDomainsError,
      },
      options,
    );
  }

  /**
   * List Organization Invitees
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListOrganizationInviteesError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListOrganizationInvitees(
    request: OrganizationService.OrganizationServiceListOrganizationInviteesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListOrganizationInviteesResponse,
    OrganizationService.OrganizationServiceListOrganizationInviteesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/invitees"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListOrganizationInviteesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListOrganizationInviteesError,
      },
      options,
    );
  }

  /**
   * List Organization Members
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListOrganizationMembersError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListOrganizationMembers(
    request: OrganizationService.OrganizationServiceListOrganizationMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListOrganizationMembersResponse,
    OrganizationService.OrganizationServiceListOrganizationMembersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/members"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListOrganizationMembersResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListOrganizationMembersError,
      },
      options,
    );
  }

  /**
   * List Team Members
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListTeamMembersError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListTeamMembers(
    request: OrganizationService.OrganizationServiceListTeamMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListTeamMembersResponse,
    OrganizationService.OrganizationServiceListTeamMembersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams/{team_name}/members"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "team_name", value: request.teamName, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListTeamMembersResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListTeamMembersError,
      },
      options,
    );
  }

  /**
   * List Teams
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListTeamsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListTeams(
    request: OrganizationService.OrganizationServiceListTeamsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListTeamsResponse,
    OrganizationService.OrganizationServiceListTeamsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListTeamsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListTeamsError,
      },
      options,
    );
  }

  /**
   * List Users MFAStatus
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListUsersMfaStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListUsersMfaStatus(
    request: OrganizationService.OrganizationServiceListUsersMfaStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListUsersMfaStatusResponse,
    OrganizationService.OrganizationServiceListUsersMfaStatusError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/users-mfa-status"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListUsersMfaStatusResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListUsersMfaStatusError,
      },
      options,
    );
  }

  /**
   * List Workspace APIKeys
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListWorkspaceApiKeysError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListWorkspaceApiKeys(
    request: OrganizationService.OrganizationServiceListWorkspaceApiKeysRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListWorkspaceApiKeysResponse,
    OrganizationService.OrganizationServiceListWorkspaceApiKeysError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/workspaces/{workspace_id}/apikeys"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListWorkspaceApiKeysResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListWorkspaceApiKeysError,
      },
      options,
    );
  }

  /**
   * List Workspace Custom Roles
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListWorkspaceCustomRolesError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListWorkspaceCustomRoles(
    request: OrganizationService.OrganizationServiceListWorkspaceCustomRolesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListWorkspaceCustomRolesResponse,
    OrganizationService.OrganizationServiceListWorkspaceCustomRolesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListWorkspaceCustomRolesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListWorkspaceCustomRolesError,
      },
      options,
    );
  }

  /**
   * List Workspace Members
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListWorkspaceMembersError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListWorkspaceMembers(
    request: OrganizationService.OrganizationServiceListWorkspaceMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListWorkspaceMembersResponse,
    OrganizationService.OrganizationServiceListWorkspaceMembersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListWorkspaceMembersResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListWorkspaceMembersError,
      },
      options,
    );
  }

  /**
   * List Workspaces
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceListWorkspacesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceListWorkspaces(
    request: OrganizationService.OrganizationServiceListWorkspacesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ListWorkspacesResponse,
    OrganizationService.OrganizationServiceListWorkspacesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/workspaces"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ListWorkspacesResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceListWorkspacesError,
      },
      options,
    );
  }

  /**
   * Ping Notification Config
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServicePingNotificationConfigError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServicePingNotificationConfig(
    request: OrganizationService.OrganizationServicePingNotificationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServicePingNotificationConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/notification-configs/{id}/ping"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1PingNotificationConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServicePingNotificationConfigError,
      },
      options,
    );
  }

  /**
   * Redeliver Notification
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceRedeliverNotificationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceRedeliverNotification(
    request: OrganizationService.OrganizationServiceRedeliverNotificationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRedeliverNotificationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/notification-configs/{config_id}/notifications/{id}/redeliver",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "config_id", value: request.configId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1RedeliverNotificationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceRedeliverNotificationError,
      },
      options,
    );
  }

  /**
   * Reject Organization
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceRejectOrganizationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceRejectOrganization(
    request: OrganizationService.OrganizationServiceRejectOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRejectOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/reject"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceRejectOrganizationError,
      },
      options,
    );
  }

  /**
   * Remove Organization Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceRemoveOrganizationMemberError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceRemoveOrganizationMember(
    request: OrganizationService.OrganizationServiceRemoveOrganizationMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceRemoveOrganizationMemberError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/members/{member_id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "member_id", value: request.memberId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceRemoveOrganizationMemberError,
      },
      options,
    );
  }

  /**
   * Remove Team Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceRemoveTeamMemberError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceRemoveTeamMember(
    request: OrganizationService.OrganizationServiceRemoveTeamMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRemoveTeamMemberError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams/{team_name}/members/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "team_name", value: request.teamName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceRemoveTeamMemberError,
      },
      options,
    );
  }

  /**
   * Remove Workspace Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceRemoveWorkspaceMemberError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceRemoveWorkspaceMember(
    request: OrganizationService.OrganizationServiceRemoveWorkspaceMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRemoveWorkspaceMemberError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceRemoveWorkspaceMemberError,
      },
      options,
    );
  }

  /**
   * Request MFAReset
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceRequestMfaResetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceRequestMfaReset(
    request: OrganizationService.OrganizationServiceRequestMfaResetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceRequestMfaResetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/users/{email}/mfa/reset"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "email", value: request.email, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1RequestMfaResetRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceRequestMfaResetError,
      },
      options,
    );
  }

  /**
   * Resolve Incidents
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceResolveIncidentsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceResolveIncidents(
    request: OrganizationService.OrganizationServiceResolveIncidentsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceResolveIncidentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/incidents/resolve"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1ResolveIncidentsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceResolveIncidentsError,
      },
      options,
    );
  }

  /**
   * Resolve Incidents
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceResolveIncidents1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceResolveIncidents1(
    request: OrganizationService.OrganizationServiceResolveIncidents1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceResolveIncidents1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/incidents/resolve",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1ResolveIncidentsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceResolveIncidents1Error,
      },
      options,
    );
  }

  /**
   * Resolve Kubernetes Assistant Conversation
   *
   * @returns OK
   *
   * @throws {@link
   * OrganizationService.OrganizationServiceResolveKubernetesAssistantConversationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceResolveKubernetesAssistantConversation(
    request: OrganizationService.OrganizationServiceResolveKubernetesAssistantConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse,
    OrganizationService.OrganizationServiceResolveKubernetesAssistantConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/k8s/resources/{resource_id}/resolve-assistant-conversation",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1ResolveKubernetesAssistantConversationRequestSchema,
        },
      },
      {
        success: {
          kind: "json",
          schema: akuityOrganizationV1ResolveKubernetesAssistantConversationResponseSchema,
        },
        errorFactory: OrganizationService.OrganizationServiceResolveKubernetesAssistantConversationError,
      },
      options,
    );
  }

  /**
   * Resolve Kubernetes Assistant Conversation
   *
   * @returns OK
   *
   * @throws {@link
   * OrganizationService.OrganizationServiceResolveKubernetesAssistantConversation1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceResolveKubernetesAssistantConversation1(
    request: OrganizationService.OrganizationServiceResolveKubernetesAssistantConversation1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ResolveKubernetesAssistantConversationResponse,
    OrganizationService.OrganizationServiceResolveKubernetesAssistantConversation1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/resources/{resource_id}/resolve-assistant-conversation",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1ResolveKubernetesAssistantConversationRequestSchema,
        },
      },
      {
        success: {
          kind: "json",
          schema: akuityOrganizationV1ResolveKubernetesAssistantConversationResponseSchema,
        },
        errorFactory: OrganizationService.OrganizationServiceResolveKubernetesAssistantConversation1Error,
      },
      options,
    );
  }

  /**
   * Set AITool Approval Status
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceSetAiToolApprovalStatusError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceSetAiToolApprovalStatus(
    request: OrganizationService.OrganizationServiceSetAiToolApprovalStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceSetAiToolApprovalStatusError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/tools/{tool_call_id}/approval-status",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
          { name: "tool_call_id", value: request.toolCallId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1SetAiToolApprovalStatusRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceSetAiToolApprovalStatusError,
      },
      options,
    );
  }

  /**
   * Set AITool Approval Status
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceSetAiToolApprovalStatus1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceSetAiToolApprovalStatus1(
    request: OrganizationService.OrganizationServiceSetAiToolApprovalStatus1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceSetAiToolApprovalStatus1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/tools/{tool_call_id}/approval-status",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
          { name: "tool_call_id", value: request.toolCallId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1SetAiToolApprovalStatusRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceSetAiToolApprovalStatus1Error,
      },
      options,
    );
  }

  /**
   * Share AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceShareAiConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceShareAiConversation(
    request: OrganizationService.OrganizationServiceShareAiConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ShareAiConversationResponse,
    OrganizationService.OrganizationServiceShareAiConversationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/conversations/{id}/share"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1ShareAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ShareAiConversationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceShareAiConversationError,
      },
      options,
    );
  }

  /**
   * Share AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceShareAiConversation1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceShareAiConversation1(
    request: OrganizationService.OrganizationServiceShareAiConversation1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1ShareAiConversationResponse,
    OrganizationService.OrganizationServiceShareAiConversation1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}/share",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1ShareAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1ShareAiConversationResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceShareAiConversation1Error,
      },
      options,
    );
  }

  /**
   * Spotlight Search Kubernetes Resources
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceSpotlightSearchKubernetesResourcesError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceSpotlightSearchKubernetesResources(
    request: OrganizationService.OrganizationServiceSpotlightSearchKubernetesResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse,
    OrganizationService.OrganizationServiceSpotlightSearchKubernetesResourcesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/k8s/spotlight-search"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "query", value: request.query, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "aiSearch", value: request.aiSearch, schema: s.optional(s.boolean()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: akuityOrganizationV1SpotlightSearchKubernetesResourcesResponseSchema,
        },
        errorFactory: OrganizationService.OrganizationServiceSpotlightSearchKubernetesResourcesError,
      },
      options,
    );
  }

  /**
   * Spotlight Search Kubernetes Resources
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceSpotlightSearchKubernetesResources1Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceSpotlightSearchKubernetesResources1(
    request: OrganizationService.OrganizationServiceSpotlightSearchKubernetesResources1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1SpotlightSearchKubernetesResourcesResponse,
    OrganizationService.OrganizationServiceSpotlightSearchKubernetesResources1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/k8s/spotlight-search",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "query", value: request.query, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
          { name: "aiSearch", value: request.aiSearch, schema: s.optional(s.boolean()) },
          { name: "kargoInstanceId", value: request.kargoInstanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: akuityOrganizationV1SpotlightSearchKubernetesResourcesResponseSchema,
        },
        errorFactory: OrganizationService.OrganizationServiceSpotlightSearchKubernetesResources1Error,
      },
      options,
    );
  }

  /**
   * Suspend AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceSuspendAiConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceSuspendAiConversation(
    request: OrganizationService.OrganizationServiceSuspendAiConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceSuspendAiConversationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/conversations/{id}/suspend"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1SuspendAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceSuspendAiConversationError,
      },
      options,
    );
  }

  /**
   * Suspend AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceSuspendAiConversation1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceSuspendAiConversation1(
    request: OrganizationService.OrganizationServiceSuspendAiConversation1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceSuspendAiConversation1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}/suspend",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1SuspendAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceSuspendAiConversation1Error,
      },
      options,
    );
  }

  /**
   * Uninvite Organization Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUninviteOrganizationMemberError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUninviteOrganizationMember(
    request: OrganizationService.OrganizationServiceUninviteOrganizationMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceUninviteOrganizationMemberError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/members/uninvite"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UninviteOrganizationMemberRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUninviteOrganizationMemberError,
      },
      options,
    );
  }

  /**
   * Unshare AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUnshareAiConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUnshareAiConversation(
    request: OrganizationService.OrganizationServiceUnshareAiConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUnshareAiConversationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/conversations/{id}/unshare"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UnshareAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUnshareAiConversationError,
      },
      options,
    );
  }

  /**
   * Unshare AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUnshareAiConversation1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUnshareAiConversation1(
    request: OrganizationService.OrganizationServiceUnshareAiConversation1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUnshareAiConversation1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}/unshare",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UnshareAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUnshareAiConversation1Error,
      },
      options,
    );
  }

  /**
   * Update AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateAiConversationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateAiConversation(
    request: OrganizationService.OrganizationServiceUpdateAiConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateAiConversationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/ai/conversations/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateAiConversationError,
      },
      options,
    );
  }

  /**
   * Update AIConversation Feedback
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateAiConversationFeedbackError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateAiConversationFeedback(
    request: OrganizationService.OrganizationServiceUpdateAiConversationFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceUpdateAiConversationFeedbackError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/conversation-feedback",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateAiConversationFeedbackRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateAiConversationFeedbackError,
      },
      options,
    );
  }

  /**
   * Update AIConversation Feedback
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateAiConversationFeedback1Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateAiConversationFeedback1(
    request: OrganizationService.OrganizationServiceUpdateAiConversationFeedback1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceUpdateAiConversationFeedback1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/conversation-feedback",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateAiConversationFeedbackRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateAiConversationFeedback1Error,
      },
      options,
    );
  }

  /**
   * Update AIConversation
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateAiConversation1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateAiConversation1(
    request: OrganizationService.OrganizationServiceUpdateAiConversation1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateAiConversation1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateAiConversationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateAiConversation1Error,
      },
      options,
    );
  }

  /**
   * Update AIMessage Feedback
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateAiMessageFeedbackError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateAiMessageFeedback(
    request: OrganizationService.OrganizationServiceUpdateAiMessageFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceUpdateAiMessageFeedbackError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/ai/conversations/{conversation_id}/feedback",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateAiMessageFeedbackRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateAiMessageFeedbackError,
      },
      options,
    );
  }

  /**
   * Update AIMessage Feedback
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateAiMessageFeedback1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateAiMessageFeedback1(
    request: OrganizationService.OrganizationServiceUpdateAiMessageFeedback1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceUpdateAiMessageFeedback1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/ai/conversations/{conversation_id}/feedback",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "conversation_id", value: request.conversationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateAiMessageFeedbackRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateAiMessageFeedback1Error,
      },
      options,
    );
  }

  /**
   * Update Argocd Instances Quota
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateArgocdInstancesQuotaError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateArgocdInstancesQuota(
    request: OrganizationService.OrganizationServiceUpdateArgocdInstancesQuotaRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceUpdateArgocdInstancesQuotaError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/instances/quota"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateArgocdInstancesQuotaRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateArgocdInstancesQuotaError,
      },
      options,
    );
  }

  /**
   * Update Billing Details
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateBillingDetailsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateBillingDetails(
    request: OrganizationService.OrganizationServiceUpdateBillingDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateBillingDetailsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/billing"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateBillingDetailsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateBillingDetailsError,
      },
      options,
    );
  }

  /**
   * Update Custom Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateCustomRoleError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateCustomRole(
    request: OrganizationService.OrganizationServiceUpdateCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1UpdateCustomRoleResponse,
    OrganizationService.OrganizationServiceUpdateCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/custom-roles/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateCustomRoleRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1UpdateCustomRoleResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceUpdateCustomRoleError,
      },
      options,
    );
  }

  /**
   * Update Kargo Instances Quota
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateKargoInstancesQuotaError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateKargoInstancesQuota(
    request: OrganizationService.OrganizationServiceUpdateKargoInstancesQuotaRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceUpdateKargoInstancesQuotaError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo-instances/quota"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateKargoInstancesQuotaRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateKargoInstancesQuotaError,
      },
      options,
    );
  }

  /**
   * Update Notification Config
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateNotificationConfigError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateNotificationConfig(
    request: OrganizationService.OrganizationServiceUpdateNotificationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1UpdateNotificationConfigResponse,
    OrganizationService.OrganizationServiceUpdateNotificationConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/notification-configs/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateNotificationConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1UpdateNotificationConfigResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceUpdateNotificationConfigError,
      },
      options,
    );
  }

  /**
   * Update OIDCMap
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateOidcMapError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateOidcMap(
    request: OrganizationService.OrganizationServiceUpdateOidcMapRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateOidcMapError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/oidc-map"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1UpdateOidcMapRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateOidcMapError,
      },
      options,
    );
  }

  /**
   * Update Organization
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateOrganizationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateOrganization(
    request: OrganizationService.OrganizationServiceUpdateOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateOrganizationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateOrganizationError,
      },
      options,
    );
  }

  /**
   * Update Organization Member Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateOrganizationMemberRoleError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateOrganizationMemberRole(
    request: OrganizationService.OrganizationServiceUpdateOrganizationMemberRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    OrganizationService.OrganizationServiceUpdateOrganizationMemberRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/members/{member_id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "member_id", value: request.memberId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateOrganizationMemberRoleRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateOrganizationMemberRoleError,
      },
      options,
    );
  }

  /**
   * Update Subscription
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateSubscriptionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateSubscription(
    request: OrganizationService.OrganizationServiceUpdateSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/organizations/{id}/billing/subscription"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateSubscriptionRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateSubscriptionError,
      },
      options,
    );
  }

  /**
   * Update Team
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateTeamError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateTeam(
    request: OrganizationService.OrganizationServiceUpdateTeamRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1UpdateTeamResponse,
    OrganizationService.OrganizationServiceUpdateTeamError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/teams/{name}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1UpdateTeamRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1UpdateTeamResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceUpdateTeamError,
      },
      options,
    );
  }

  /**
   * Update Team OIDCMap
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateTeamOidcMapError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateTeamOidcMap(
    request: OrganizationService.OrganizationServiceUpdateTeamOidcMapRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OrganizationService.OrganizationServiceUpdateTeamOidcMapError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/teams-oidc-map"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateTeamOidcMapRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OrganizationService.OrganizationServiceUpdateTeamOidcMapError,
      },
      options,
    );
  }

  /**
   * Update Workspace
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateWorkspaceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateWorkspace(
    request: OrganizationService.OrganizationServiceUpdateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1UpdateWorkspaceResponse,
    OrganizationService.OrganizationServiceUpdateWorkspaceError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/workspaces/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityOrganizationV1UpdateWorkspaceRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1UpdateWorkspaceResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceUpdateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Update Workspace Custom Role
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateWorkspaceCustomRoleError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateWorkspaceCustomRole(
    request: OrganizationService.OrganizationServiceUpdateWorkspaceCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1UpdateWorkspaceCustomRoleResponse,
    OrganizationService.OrganizationServiceUpdateWorkspaceCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/workspaces/{workspace_id}/custom-roles/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateWorkspaceCustomRoleRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1UpdateWorkspaceCustomRoleResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceUpdateWorkspaceCustomRoleError,
      },
      options,
    );
  }

  /**
   * Update Workspace Member
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateWorkspaceMemberError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateWorkspaceMember(
    request: OrganizationService.OrganizationServiceUpdateWorkspaceMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1UpdateWorkspaceMemberResponse,
    OrganizationService.OrganizationServiceUpdateWorkspaceMemberError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateWorkspaceMemberRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1UpdateWorkspaceMemberResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceUpdateWorkspaceMemberError,
      },
      options,
    );
  }

  /**
   * Update Workspace Members
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceUpdateWorkspaceMembersError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceUpdateWorkspaceMembers(
    request: OrganizationService.OrganizationServiceUpdateWorkspaceMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1UpdateWorkspaceMembersResponse,
    OrganizationService.OrganizationServiceUpdateWorkspaceMembersError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/members",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1UpdateWorkspaceMembersRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1UpdateWorkspaceMembersResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceUpdateWorkspaceMembersError,
      },
      options,
    );
  }

  /**
   * Verify Organization Domains
   *
   * @returns OK
   *
   * @throws {@link OrganizationService.OrganizationServiceVerifyOrganizationDomainsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  organizationServiceVerifyOrganizationDomains(
    request: OrganizationService.OrganizationServiceVerifyOrganizationDomainsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityOrganizationV1VerifyOrganizationDomainsResponse,
    OrganizationService.OrganizationServiceVerifyOrganizationDomainsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/organizations/{organization_id}/domains"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityOrganizationV1VerifyOrganizationDomainsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityOrganizationV1VerifyOrganizationDomainsResponseSchema },
        errorFactory: OrganizationService.OrganizationServiceVerifyOrganizationDomainsError,
      },
      options,
    );
  }
}

export namespace OrganizationService {
  export type OrganizationServiceAddTeamMemberRequest = {
    organizationId: string;
    teamName: string;
    body: AkuityOrganizationV1AddTeamMemberRequest;
  };

  export class OrganizationServiceAddTeamMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceAddTeamMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceAddWorkspaceMemberRequest = {
    organizationId: string;
    workspaceId: string;
    body: AkuityOrganizationV1AddWorkspaceMemberRequest;
  };

  export class OrganizationServiceAddWorkspaceMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceAddWorkspaceMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceBillingCheckoutRequest = {
    id: string;
    body: AkuityOrganizationV1BillingCheckoutRequest;
  };

  export class OrganizationServiceBillingCheckoutError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceBillingCheckoutError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCancelSubscriptionRequest = {
    organizationId: string;
    body: AkuityOrganizationV1CancelSubscriptionRequest;
  };

  export class OrganizationServiceCancelSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCancelSubscriptionError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateAiConversationRequest = {
    organizationId: string;
    body: AkuityOrganizationV1CreateAiConversationRequest;
  };

  export class OrganizationServiceCreateAiConversationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateAiConversationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateAiConversation1Request = {
    organizationId: string;
    body: AkuityOrganizationV1CreateAiConversationRequest;
  };

  export class OrganizationServiceCreateAiConversation1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateAiConversation1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateAiMessageRequest = {
    organizationId: string;
    conversationId: string;
    body: AkuityOrganizationV1CreateAiMessageRequest;
  };

  export class OrganizationServiceCreateAiMessageError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateAiMessageError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateAiMessage1Request = {
    organizationId: string;
    conversationId: string;
    body: AkuityOrganizationV1CreateAiMessageRequest;
  };

  export class OrganizationServiceCreateAiMessage1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateAiMessage1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateCustomRoleRequest = {
    organizationId: string;
    body: AkuityOrganizationV1CreateCustomRoleRequest;
  };

  export class OrganizationServiceCreateCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateIncidentRequest = {
    organizationId: string;
    body: Record<string, unknown>;
  };

  export class OrganizationServiceCreateIncidentError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateIncidentError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateNotificationConfigRequest = {
    organizationId: string;
    body: AkuityOrganizationV1CreateNotificationConfigRequest;
  };

  export class OrganizationServiceCreateNotificationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateNotificationConfigError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateOrganizationRequest = {
    body: AkuityOrganizationV1CreateOrganizationRequest;
  };

  export class OrganizationServiceCreateOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateOrganizationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateOrganizationApiKeyRequest = {
    id: string;
    body: AkuityOrganizationV1CreateOrganizationApiKeyRequest;
  };

  export class OrganizationServiceCreateOrganizationApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateOrganizationApiKeyError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateTeamRequest = {
    organizationId: string;
    body: AkuityOrganizationV1CreateTeamRequest;
  };

  export class OrganizationServiceCreateTeamError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateTeamError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateWorkspaceRequest = {
    organizationId: string;
    body: AkuityOrganizationV1CreateWorkspaceRequest;
  };

  export class OrganizationServiceCreateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateWorkspaceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateWorkspaceApiKeyRequest = {
    id: string;
    workspaceId: string;
    body: AkuityOrganizationV1CreateWorkspaceApiKeyRequest;
  };

  export class OrganizationServiceCreateWorkspaceApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateWorkspaceApiKeyError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceCreateWorkspaceCustomRoleRequest = {
    organizationId: string;
    workspaceId: string;
    body: AkuityOrganizationV1CreateWorkspaceCustomRoleRequest;
  };

  export class OrganizationServiceCreateWorkspaceCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceCreateWorkspaceCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteAiConversationRequest = {
    organizationId: string;
    id: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceDeleteAiConversationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteAiConversationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteAiConversation1Request = {
    organizationId: string;
    id: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceDeleteAiConversation1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteAiConversation1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteCustomRoleRequest = {
    organizationId: string;
    id: string;
  };

  export class OrganizationServiceDeleteCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteKubernetesResourceRequest = {
    organizationId: string;
    instanceId: string;
    clusterId: string;
    resourceId: string;
  };

  export class OrganizationServiceDeleteKubernetesResourceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteKubernetesResourceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteKubernetesResource1Request = {
    organizationId: string;
    instanceId: string;
    clusterId: string;
    resourceId: string;
  };

  export class OrganizationServiceDeleteKubernetesResource1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteKubernetesResource1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteNotificationConfigRequest = {
    organizationId: string;
    id: string;
  };

  export class OrganizationServiceDeleteNotificationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteNotificationConfigError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteOrganizationRequest = {
    id: string;
  };

  export class OrganizationServiceDeleteOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteOrganizationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteOrganizationDomainRequest = {
    organizationId: string;
    domain: string;
  };

  export class OrganizationServiceDeleteOrganizationDomainError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteOrganizationDomainError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteSsoConfigurationRequest = {
    id: string;
  };

  export class OrganizationServiceDeleteSsoConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteSsoConfigurationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteTeamRequest = {
    organizationId: string;
    name: string;
  };

  export class OrganizationServiceDeleteTeamError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteTeamError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteWorkspaceRequest = {
    organizationId: string;
    id: string;
  };

  export class OrganizationServiceDeleteWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteWorkspaceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceDeleteWorkspaceCustomRoleRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class OrganizationServiceDeleteWorkspaceCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceDeleteWorkspaceCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceEnsureSsoConfigurationRequest = {
    id: string;
    body: AkuityOrganizationV1EnsureSsoConfigurationRequest;
  };

  export class OrganizationServiceEnsureSsoConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceEnsureSsoConfigurationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAiConversationRequest = {
    organizationId: string;
    id: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceGetAiConversationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAiConversationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAiConversationStreamRequest = {
    organizationId: string;
    id: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceGetAiConversationStreamError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAiConversationStreamError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAiConversationStream1Request = {
    organizationId: string;
    id: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceGetAiConversationStream1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAiConversationStream1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAiConversation1Request = {
    organizationId: string;
    id: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceGetAiConversation1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAiConversation1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAiModelsRequest = {
    organizationId: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceGetAiModelsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAiModelsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAiModels1Request = {
    organizationId: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceGetAiModels1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAiModels1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAiProviderModelsRequest = {
    organizationId: string;
    provider: string;
    instanceId?: string;
    kargoInstanceId?: string;
    apiBase?: string;
    apiKey?: string;
  };

  export class OrganizationServiceGetAiProviderModelsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAiProviderModelsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAiProviderModels1Request = {
    organizationId: string;
    provider: string;
    instanceId?: string;
    kargoInstanceId?: string;
    apiBase?: string;
    apiKey?: string;
  };

  export class OrganizationServiceGetAiProviderModels1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAiProviderModels1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAuditLogsRequest = {
    id: string;
  };

  export class OrganizationServiceGetAuditLogsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAuditLogsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAuditLogsInCsvRequest = {
    id: string;
  };

  export class OrganizationServiceGetAuditLogsInCsvError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAuditLogsInCsvError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetAvailableAddonsRequest = {
    id: string;
    plan: string;
  };

  export class OrganizationServiceGetAvailableAddonsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetAvailableAddonsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetCustomRoleRequest = {
    organizationId: string;
    id: string;
  };

  export class OrganizationServiceGetCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetCustomerDetailsRequest = {
    id: string;
  };

  export class OrganizationServiceGetCustomerDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetCustomerDetailsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetFeatureStatusesRequest = {
    id: string;
  };

  export class OrganizationServiceGetFeatureStatusesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetFeatureStatusesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubeVisionUsageRequest = {
    organizationId: string;
  };

  export class OrganizationServiceGetKubeVisionUsageError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubeVisionUsageError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubeVisionUsageToCsvRequest = {
    organizationId: string;
  };

  export class OrganizationServiceGetKubeVisionUsageToCsvError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubeVisionUsageToCsvError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesAssistantSuggestionRequest = {
    organizationId: string;
    resourceId: string;
    body: AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest;
  };

  export class OrganizationServiceGetKubernetesAssistantSuggestionError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesAssistantSuggestionError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesAssistantSuggestion1Request = {
    organizationId: string;
    resourceId: string;
    body: AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest;
  };

  export class OrganizationServiceGetKubernetesAssistantSuggestion1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesAssistantSuggestion1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesClusterDetailRequest = {
    organizationId: string;
    instanceId: string;
    clusterId: string;
  };

  export class OrganizationServiceGetKubernetesClusterDetailError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesClusterDetailError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesClusterDetail1Request = {
    organizationId: string;
    instanceId: string;
    clusterId: string;
  };

  export class OrganizationServiceGetKubernetesClusterDetail1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesClusterDetail1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesContainerRequest = {
    organizationId: string;
    containerId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesContainerError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesContainerError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesContainer1Request = {
    organizationId: string;
    containerId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesContainer1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesContainer1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesEventsRequest = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesEventsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesEventsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesEvents1Request = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesEvents1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesEvents1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesImageDetailRequest = {
    organizationId: string;
    instanceId?: string;
    clusterId?: string;
    imageId?: string;
  };

  export class OrganizationServiceGetKubernetesImageDetailError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesImageDetailError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesImageDetail1Request = {
    organizationId: string;
    instanceId?: string;
    clusterId?: string;
    imageId?: string;
  };

  export class OrganizationServiceGetKubernetesImageDetail1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesImageDetail1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesLogsRequest = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
    sinceSeconds?: string;
    tailLines?: string;
    follow?: boolean;
    previous?: boolean;
    filter?: string;
  };

  export class OrganizationServiceGetKubernetesLogsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesLogsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesLogs1Request = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
    sinceSeconds?: string;
    tailLines?: string;
    follow?: boolean;
    previous?: boolean;
    filter?: string;
  };

  export class OrganizationServiceGetKubernetesLogs1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesLogs1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesManifestRequest = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesManifestError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesManifestError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesManifest1Request = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesManifest1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesManifest1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesNamespaceDetailRequest = {
    organizationId: string;
    namespaceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesNamespaceDetailError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesNamespaceDetailError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesNamespaceDetail1Request = {
    organizationId: string;
    namespaceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesNamespaceDetail1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesNamespaceDetail1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesNodeRequest = {
    organizationId: string;
    nodeId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesNodeError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesNodeError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesNode1Request = {
    organizationId: string;
    nodeId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesNode1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesNode1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesPodRequest = {
    organizationId: string;
    podId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesPodError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesPodError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesPod1Request = {
    organizationId: string;
    podId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesPod1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesPod1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesResourceDetailRequest = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesResourceDetailError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesResourceDetailError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesResourceDetail1Request = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesResourceDetail1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesResourceDetail1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesResourceDiffRequest = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesResourceDiffError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesResourceDiffError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesResourceDiff1Request = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
  };

  export class OrganizationServiceGetKubernetesResourceDiff1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesResourceDiff1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesSummaryRequest = {
    organizationId: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceGetKubernetesSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesSummaryError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetKubernetesSummary1Request = {
    organizationId: string;
    instanceId?: string;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceGetKubernetesSummary1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetKubernetesSummary1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetNotificationConfigRequest = {
    organizationId: string;
    id: string;
  };

  export class OrganizationServiceGetNotificationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetNotificationConfigError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetNotificationDeliveryHistoryDetailRequest = {
    organizationId: string;
    configId: string;
    id: string;
  };

  export class OrganizationServiceGetNotificationDeliveryHistoryDetailError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetNotificationDeliveryHistoryDetailError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetOidcMapRequest = {
    id: string;
  };

  export class OrganizationServiceGetOidcMapError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetOidcMapError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetOrganizationRequest = {
    id: string;
    idType?: AkuityTypesIdV1Type;
  };

  export class OrganizationServiceGetOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetOrganizationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetOrganizationPermissionsRequest = {
    id: string;
  };

  export class OrganizationServiceGetOrganizationPermissionsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetOrganizationPermissionsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetSsoConfigurationRequest = {
    id: string;
  };

  export class OrganizationServiceGetSsoConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetSsoConfigurationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetTeamRequest = {
    organizationId: string;
    name: string;
  };

  export class OrganizationServiceGetTeamError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetTeamError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetTeamMemberRequest = {
    organizationId: string;
    teamName: string;
    id: string;
  };

  export class OrganizationServiceGetTeamMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetTeamMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetTeamOidcMapRequest = {
    organizationId: string;
  };

  export class OrganizationServiceGetTeamOidcMapError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetTeamOidcMapError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetUserRoleInOrganizationRequest = {
    id: string;
  };

  export class OrganizationServiceGetUserRoleInOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetUserRoleInOrganizationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetWorkspaceRequest = {
    organizationId: string;
    id: string;
  };

  export class OrganizationServiceGetWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetWorkspaceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetWorkspaceCustomRoleRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class OrganizationServiceGetWorkspaceCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetWorkspaceCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceGetWorkspaceMemberRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class OrganizationServiceGetWorkspaceMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceGetWorkspaceMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceInviteMembersRequest = {
    id: string;
    body: AkuityOrganizationV1InviteMembersRequest;
  };

  export class OrganizationServiceInviteMembersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceInviteMembersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceJoinOrganizationRequest = {
    id: string;
  };

  export class OrganizationServiceJoinOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceJoinOrganizationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListAiConversationSuggestionsRequest = {
    organizationId: string;
    conversationId: string;
    body: AkuityOrganizationV1ListAiConversationSuggestionsRequest;
  };

  export class OrganizationServiceListAiConversationSuggestionsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAiConversationSuggestionsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListAiConversationSuggestions1Request = {
    organizationId: string;
    conversationId: string;
    body: AkuityOrganizationV1ListAiConversationSuggestionsRequest;
  };

  export class OrganizationServiceListAiConversationSuggestions1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAiConversationSuggestions1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListAiConversationsRequest = {
    organizationId: string;
    instanceId?: string;
    incidentOnly?: boolean;
    incidentStatus?: AkuityOrganizationV1IncidentStatus;
    application?: string;
    namespace?: string;
    titleContains?: string;
    offset?: number;
    limit?: number;
    clusterId?: string;
    kargoProject?: string;
    kargoInstanceId?: string;
    scheduledTaskOnly?: boolean;
    scheduledTaskStatus?: AkuityOrganizationV1ScheduledTaskStatus;
    startTime?: string;
    endTime?: string;
    hasUserInteractions?: boolean;
  };

  export class OrganizationServiceListAiConversationsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAiConversationsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListAiConversations1Request = {
    organizationId: string;
    instanceId?: string;
    incidentOnly?: boolean;
    incidentStatus?: AkuityOrganizationV1IncidentStatus;
    application?: string;
    namespace?: string;
    titleContains?: string;
    offset?: number;
    limit?: number;
    clusterId?: string;
    kargoProject?: string;
    kargoInstanceId?: string;
    scheduledTaskOnly?: boolean;
    scheduledTaskStatus?: AkuityOrganizationV1ScheduledTaskStatus;
    startTime?: string;
    endTime?: string;
    hasUserInteractions?: boolean;
  };

  export class OrganizationServiceListAiConversations1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAiConversations1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListAiToolsRequest = {
    organizationId: string;
  };

  export class OrganizationServiceListAiToolsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAiToolsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListAiTools1Request = {
    organizationId: string;
  };

  export class OrganizationServiceListAiTools1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAiTools1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListArgoCdApplicationsRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    filler?: AkuityOrganizationV1ApplicationFiller;
    clusterLabelSelector?: string;
    search?: string;
    groupBy?: AkuityOrganizationV1ApplicationGroupBy[];
  };

  export class OrganizationServiceListArgoCdApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListArgoCdApplicationsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListArgoCdApplications1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    filler?: AkuityOrganizationV1ApplicationFiller;
    clusterLabelSelector?: string;
    search?: string;
    groupBy?: AkuityOrganizationV1ApplicationGroupBy[];
  };

  export class OrganizationServiceListArgoCdApplications1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListArgoCdApplications1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListArgocdInstancesQuotaRequest = {
    organizationId: string;
  };

  export class OrganizationServiceListArgocdInstancesQuotaError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListArgocdInstancesQuotaError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListAuditLogsArchivesRequest = {
    id: string;
  };

  export class OrganizationServiceListAuditLogsArchivesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAuditLogsArchivesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class OrganizationServiceListAuthenticatedUserOrganizationsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAuthenticatedUserOrganizationsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListAvailablePlansRequest = {
    id?: string;
  };

  export class OrganizationServiceListAvailablePlansError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListAvailablePlansError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListCustomRolesRequest = {
    organizationId: string;
    limit?: number;
    offset?: number;
  };

  export class OrganizationServiceListCustomRolesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListCustomRolesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKargoInstancesQuotaRequest = {
    organizationId: string;
  };

  export class OrganizationServiceListKargoInstancesQuotaError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKargoInstancesQuotaError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesAuditLogsRequest = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
    actorId?: string[];
    action?: string[];
    limit?: number;
    offset?: number;
  };

  export class OrganizationServiceListKubernetesAuditLogsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesAuditLogsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesAuditLogs1Request = {
    organizationId: string;
    resourceId: string;
    instanceId?: string;
    clusterId?: string;
    actorId?: string[];
    action?: string[];
    limit?: number;
    offset?: number;
  };

  export class OrganizationServiceListKubernetesAuditLogs1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesAuditLogs1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesContainersRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    podId?: string;
    orderBy?: string;
    image?: string;
    imageTag?: string;
    limit?: number;
    offset?: number;
    nameContains?: string;
    status?: AkuityOrganizationV1ContainerStatus;
    type?: AkuityOrganizationV1ContainerType;
    imageDigest?: string;
    namespace?: string;
    podName?: string;
  };

  export class OrganizationServiceListKubernetesContainersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesContainersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesContainersToCsvRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    podId?: string;
    orderBy?: string;
    image?: string;
    imageTag?: string;
    limit?: number;
    offset?: number;
    nameContains?: string;
    status?: AkuityOrganizationV1ContainerStatus;
    type?: AkuityOrganizationV1ContainerType;
    imageDigest?: string;
    namespace?: string;
    podName?: string;
  };

  export class OrganizationServiceListKubernetesContainersToCsvError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesContainersToCsvError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesContainersToCsv1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    podId?: string;
    orderBy?: string;
    image?: string;
    imageTag?: string;
    limit?: number;
    offset?: number;
    nameContains?: string;
    status?: AkuityOrganizationV1ContainerStatus;
    type?: AkuityOrganizationV1ContainerType;
    imageDigest?: string;
    namespace?: string;
    podName?: string;
  };

  export class OrganizationServiceListKubernetesContainersToCsv1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesContainersToCsv1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesContainers1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    podId?: string;
    orderBy?: string;
    image?: string;
    imageTag?: string;
    limit?: number;
    offset?: number;
    nameContains?: string;
    status?: AkuityOrganizationV1ContainerStatus;
    type?: AkuityOrganizationV1ContainerType;
    imageDigest?: string;
    namespace?: string;
    podName?: string;
  };

  export class OrganizationServiceListKubernetesContainers1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesContainers1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesDeprecatedApIsRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    orderBy?: string;
    group?: string;
    version?: string;
    kind?: string;
    limit?: number;
    offset?: number;
    apiVersionContains?: string;
    severity?: AkuityTypesK8SV1DeprecatedInfoSeverity;
  };

  export class OrganizationServiceListKubernetesDeprecatedApIsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesDeprecatedApIsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesDeprecatedApIsToCsvRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    orderBy?: string;
    group?: string;
    version?: string;
    kind?: string;
    limit?: number;
    offset?: number;
    apiVersionContains?: string;
    severity?: AkuityTypesK8SV1DeprecatedInfoSeverity;
  };

  export class OrganizationServiceListKubernetesDeprecatedApIsToCsvError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesDeprecatedApIsToCsvError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesDeprecatedApIsToCsv1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    orderBy?: string;
    group?: string;
    version?: string;
    kind?: string;
    limit?: number;
    offset?: number;
    apiVersionContains?: string;
    severity?: AkuityTypesK8SV1DeprecatedInfoSeverity;
  };

  export class OrganizationServiceListKubernetesDeprecatedApIsToCsv1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesDeprecatedApIsToCsv1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesDeprecatedApIs1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    orderBy?: string;
    group?: string;
    version?: string;
    kind?: string;
    limit?: number;
    offset?: number;
    apiVersionContains?: string;
    severity?: AkuityTypesK8SV1DeprecatedInfoSeverity;
  };

  export class OrganizationServiceListKubernetesDeprecatedApIs1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesDeprecatedApIs1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesEnabledClustersRequest = {
    organizationId: string;
    instanceId?: string;
    hasDeprecatedApis?: boolean;
  };

  export class OrganizationServiceListKubernetesEnabledClustersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesEnabledClustersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesEnabledClusters1Request = {
    organizationId: string;
    instanceId?: string;
    hasDeprecatedApis?: boolean;
  };

  export class OrganizationServiceListKubernetesEnabledClusters1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesEnabledClusters1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesImagesRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    orderBy?: string;
    limit?: number;
    offset?: number;
    nameContains?: string;
    digest?: string;
  };

  export class OrganizationServiceListKubernetesImagesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesImagesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesImagesToCsvRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    orderBy?: string;
    limit?: number;
    offset?: number;
    nameContains?: string;
    digest?: string;
  };

  export class OrganizationServiceListKubernetesImagesToCsvError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesImagesToCsvError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesImagesToCsv1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    orderBy?: string;
    limit?: number;
    offset?: number;
    nameContains?: string;
    digest?: string;
  };

  export class OrganizationServiceListKubernetesImagesToCsv1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesImagesToCsv1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesImages1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    orderBy?: string;
    limit?: number;
    offset?: number;
    nameContains?: string;
    digest?: string;
  };

  export class OrganizationServiceListKubernetesImages1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesImages1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesNamespacesRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    nodeName?: string;
  };

  export class OrganizationServiceListKubernetesNamespacesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesNamespacesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesNamespacesDetailsRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    groupBy?: AkuityOrganizationV1NamespaceGroupBy[];
    filler?: AkuityOrganizationV1NamespaceFiller;
  };

  export class OrganizationServiceListKubernetesNamespacesDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesNamespacesDetailsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesNamespacesDetails1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    groupBy?: AkuityOrganizationV1NamespaceGroupBy[];
    filler?: AkuityOrganizationV1NamespaceFiller;
  };

  export class OrganizationServiceListKubernetesNamespacesDetails1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesNamespacesDetails1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesNamespaces1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    nodeName?: string;
  };

  export class OrganizationServiceListKubernetesNamespaces1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesNamespaces1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesNodesRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    groupBy?: AkuityOrganizationV1NodeGroupBy[];
    filler?: AkuityOrganizationV1NodeFiller;
  };

  export class OrganizationServiceListKubernetesNodesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesNodesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesNodes1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    groupBy?: AkuityOrganizationV1NodeGroupBy[];
    filler?: AkuityOrganizationV1NodeFiller;
  };

  export class OrganizationServiceListKubernetesNodes1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesNodes1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesPodsRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    groupBy?: AkuityOrganizationV1PodGroupBy[];
    filler?: AkuityOrganizationV1PodFiller;
  };

  export class OrganizationServiceListKubernetesPodsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesPodsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesPods1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    groupBy?: AkuityOrganizationV1PodGroupBy[];
    filler?: AkuityOrganizationV1PodFiller;
  };

  export class OrganizationServiceListKubernetesPods1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesPods1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesResourceTypesRequest = {
    organizationId: string;
    instanceId?: string;
  };

  export class OrganizationServiceListKubernetesResourceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesResourceTypesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesResourceTypes1Request = {
    organizationId: string;
    instanceId?: string;
  };

  export class OrganizationServiceListKubernetesResourceTypes1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesResourceTypes1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesResourcesRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    namespaces?: string[];
    kind?: string;
    group?: string;
    limit?: number;
    offset?: number;
    ownerId?: string;
    nameContains?: string;
    orderBy?: string;
    version?: string;
    where?: string;
    hasDeletionTimestamp?: boolean;
    treeView?: boolean;
    name?: string;
    treeViewNameContains?: string;
    treeViewResourceKinds?: string[];
    treeViewHealthStatuses?: AkuityOrganizationV1HealthStatus[];
    healthStatuses?: AkuityOrganizationV1HealthStatus[];
    labels?: string[];
    annotations?: string[];
  };

  export class OrganizationServiceListKubernetesResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesResourcesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesResourcesToCsvRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    namespaces?: string[];
    kind?: string;
    group?: string;
    limit?: number;
    offset?: number;
    ownerId?: string;
    nameContains?: string;
    orderBy?: string;
    version?: string;
    where?: string;
    hasDeletionTimestamp?: boolean;
    treeView?: boolean;
    name?: string;
    treeViewNameContains?: string;
    treeViewResourceKinds?: string[];
    treeViewHealthStatuses?: AkuityOrganizationV1HealthStatus[];
    healthStatuses?: AkuityOrganizationV1HealthStatus[];
    labels?: string[];
    annotations?: string[];
  };

  export class OrganizationServiceListKubernetesResourcesToCsvError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesResourcesToCsvError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesResourcesToCsv1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    namespaces?: string[];
    kind?: string;
    group?: string;
    limit?: number;
    offset?: number;
    ownerId?: string;
    nameContains?: string;
    orderBy?: string;
    version?: string;
    where?: string;
    hasDeletionTimestamp?: boolean;
    treeView?: boolean;
    name?: string;
    treeViewNameContains?: string;
    treeViewResourceKinds?: string[];
    treeViewHealthStatuses?: AkuityOrganizationV1HealthStatus[];
    healthStatuses?: AkuityOrganizationV1HealthStatus[];
    labels?: string[];
    annotations?: string[];
  };

  export class OrganizationServiceListKubernetesResourcesToCsv1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesResourcesToCsv1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesResources1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    namespaces?: string[];
    kind?: string;
    group?: string;
    limit?: number;
    offset?: number;
    ownerId?: string;
    nameContains?: string;
    orderBy?: string;
    version?: string;
    where?: string;
    hasDeletionTimestamp?: boolean;
    treeView?: boolean;
    name?: string;
    treeViewNameContains?: string;
    treeViewResourceKinds?: string[];
    treeViewHealthStatuses?: AkuityOrganizationV1HealthStatus[];
    healthStatuses?: AkuityOrganizationV1HealthStatus[];
    labels?: string[];
    annotations?: string[];
  };

  export class OrganizationServiceListKubernetesResources1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesResources1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesTimelineEventsRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    namespaces?: string[];
    timelineResourceIds?: string[];
    applicationNames?: string[];
  };

  export class OrganizationServiceListKubernetesTimelineEventsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesTimelineEventsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesTimelineEvents1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    namespaces?: string[];
    timelineResourceIds?: string[];
    applicationNames?: string[];
  };

  export class OrganizationServiceListKubernetesTimelineEvents1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesTimelineEvents1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesTimelineResourcesRequest = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    namespaces?: string[];
    group?: string;
    kind?: string;
    limit?: number;
    offset?: number;
  };

  export class OrganizationServiceListKubernetesTimelineResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesTimelineResourcesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListKubernetesTimelineResources1Request = {
    organizationId: string;
    instanceId?: string;
    clusterIds?: string[];
    namespaces?: string[];
    group?: string;
    kind?: string;
    limit?: number;
    offset?: number;
  };

  export class OrganizationServiceListKubernetesTimelineResources1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListKubernetesTimelineResources1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListNotificationConfigsRequest = {
    organizationId: string;
    limit?: string;
    offset?: string;
    deliveryMethods?: AkuityOrganizationV1DeliveryMethod[];
  };

  export class OrganizationServiceListNotificationConfigsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListNotificationConfigsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListNotificationDeliveryHistoryRequest = {
    organizationId: string;
    id: string;
    limit?: string;
    offset?: string;
  };

  export class OrganizationServiceListNotificationDeliveryHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListNotificationDeliveryHistoryError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListOrganizationApiKeysRequest = {
    id: string;
  };

  export class OrganizationServiceListOrganizationApiKeysError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListOrganizationApiKeysError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListOrganizationDomainsRequest = {
    organizationId: string;
  };

  export class OrganizationServiceListOrganizationDomainsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListOrganizationDomainsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListOrganizationInviteesRequest = {
    id: string;
  };

  export class OrganizationServiceListOrganizationInviteesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListOrganizationInviteesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListOrganizationMembersRequest = {
    id: string;
  };

  export class OrganizationServiceListOrganizationMembersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListOrganizationMembersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListTeamMembersRequest = {
    organizationId: string;
    teamName: string;
    limit?: string;
    offset?: string;
  };

  export class OrganizationServiceListTeamMembersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListTeamMembersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListTeamsRequest = {
    organizationId: string;
    limit?: string;
    offset?: string;
  };

  export class OrganizationServiceListTeamsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListTeamsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListUsersMfaStatusRequest = {
    organizationId: string;
  };

  export class OrganizationServiceListUsersMfaStatusError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListUsersMfaStatusError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListWorkspaceApiKeysRequest = {
    id: string;
    workspaceId: string;
  };

  export class OrganizationServiceListWorkspaceApiKeysError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListWorkspaceApiKeysError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListWorkspaceCustomRolesRequest = {
    organizationId: string;
    workspaceId: string;
    limit?: number;
    offset?: number;
  };

  export class OrganizationServiceListWorkspaceCustomRolesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListWorkspaceCustomRolesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListWorkspaceMembersRequest = {
    organizationId: string;
    workspaceId: string;
    limit?: number;
    offset?: number;
  };

  export class OrganizationServiceListWorkspaceMembersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListWorkspaceMembersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceListWorkspacesRequest = {
    organizationId: string;
    limit?: number;
    offset?: number;
  };

  export class OrganizationServiceListWorkspacesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceListWorkspacesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServicePingNotificationConfigRequest = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1PingNotificationConfigRequest;
  };

  export class OrganizationServicePingNotificationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServicePingNotificationConfigError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceRedeliverNotificationRequest = {
    organizationId: string;
    configId: string;
    id: string;
    body: AkuityOrganizationV1RedeliverNotificationRequest;
  };

  export class OrganizationServiceRedeliverNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceRedeliverNotificationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceRejectOrganizationRequest = {
    id: string;
  };

  export class OrganizationServiceRejectOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceRejectOrganizationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceRemoveOrganizationMemberRequest = {
    id: string;
    memberId: string;
  };

  export class OrganizationServiceRemoveOrganizationMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceRemoveOrganizationMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceRemoveTeamMemberRequest = {
    organizationId: string;
    teamName: string;
    id: string;
  };

  export class OrganizationServiceRemoveTeamMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceRemoveTeamMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceRemoveWorkspaceMemberRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class OrganizationServiceRemoveWorkspaceMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceRemoveWorkspaceMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceRequestMfaResetRequest = {
    organizationId: string;
    email: string;
    body: AkuityOrganizationV1RequestMfaResetRequest;
  };

  export class OrganizationServiceRequestMfaResetError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceRequestMfaResetError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceResolveIncidentsRequest = {
    organizationId: string;
    body: AkuityOrganizationV1ResolveIncidentsRequest;
  };

  export class OrganizationServiceResolveIncidentsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceResolveIncidentsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceResolveIncidents1Request = {
    organizationId: string;
    body: AkuityOrganizationV1ResolveIncidentsRequest;
  };

  export class OrganizationServiceResolveIncidents1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceResolveIncidents1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceResolveKubernetesAssistantConversationRequest = {
    organizationId: string;
    resourceId: string;
    body: AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest;
  };

  export class OrganizationServiceResolveKubernetesAssistantConversationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceResolveKubernetesAssistantConversationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceResolveKubernetesAssistantConversation1Request = {
    organizationId: string;
    resourceId: string;
    body: AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest;
  };

  export class OrganizationServiceResolveKubernetesAssistantConversation1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceResolveKubernetesAssistantConversation1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceSetAiToolApprovalStatusRequest = {
    organizationId: string;
    conversationId: string;
    toolCallId: string;
    body: AkuityOrganizationV1SetAiToolApprovalStatusRequest;
  };

  export class OrganizationServiceSetAiToolApprovalStatusError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceSetAiToolApprovalStatusError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceSetAiToolApprovalStatus1Request = {
    organizationId: string;
    conversationId: string;
    toolCallId: string;
    body: AkuityOrganizationV1SetAiToolApprovalStatusRequest;
  };

  export class OrganizationServiceSetAiToolApprovalStatus1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceSetAiToolApprovalStatus1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceShareAiConversationRequest = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1ShareAiConversationRequest;
  };

  export class OrganizationServiceShareAiConversationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceShareAiConversationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceShareAiConversation1Request = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1ShareAiConversationRequest;
  };

  export class OrganizationServiceShareAiConversation1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceShareAiConversation1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceSpotlightSearchKubernetesResourcesRequest = {
    organizationId: string;
    instanceId?: string;
    query?: string;
    limit?: number;
    offset?: number;
    aiSearch?: boolean;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceSpotlightSearchKubernetesResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceSpotlightSearchKubernetesResourcesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceSpotlightSearchKubernetesResources1Request = {
    organizationId: string;
    instanceId?: string;
    query?: string;
    limit?: number;
    offset?: number;
    aiSearch?: boolean;
    kargoInstanceId?: string;
  };

  export class OrganizationServiceSpotlightSearchKubernetesResources1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceSpotlightSearchKubernetesResources1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceSuspendAiConversationRequest = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1SuspendAiConversationRequest;
  };

  export class OrganizationServiceSuspendAiConversationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceSuspendAiConversationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceSuspendAiConversation1Request = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1SuspendAiConversationRequest;
  };

  export class OrganizationServiceSuspendAiConversation1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceSuspendAiConversation1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUninviteOrganizationMemberRequest = {
    id: string;
    body: AkuityOrganizationV1UninviteOrganizationMemberRequest;
  };

  export class OrganizationServiceUninviteOrganizationMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUninviteOrganizationMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUnshareAiConversationRequest = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1UnshareAiConversationRequest;
  };

  export class OrganizationServiceUnshareAiConversationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUnshareAiConversationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUnshareAiConversation1Request = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1UnshareAiConversationRequest;
  };

  export class OrganizationServiceUnshareAiConversation1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUnshareAiConversation1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateAiConversationRequest = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1UpdateAiConversationRequest;
  };

  export class OrganizationServiceUpdateAiConversationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateAiConversationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateAiConversationFeedbackRequest = {
    organizationId: string;
    conversationId: string;
    body: AkuityOrganizationV1UpdateAiConversationFeedbackRequest;
  };

  export class OrganizationServiceUpdateAiConversationFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateAiConversationFeedbackError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateAiConversationFeedback1Request = {
    organizationId: string;
    conversationId: string;
    body: AkuityOrganizationV1UpdateAiConversationFeedbackRequest;
  };

  export class OrganizationServiceUpdateAiConversationFeedback1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateAiConversationFeedback1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateAiConversation1Request = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1UpdateAiConversationRequest;
  };

  export class OrganizationServiceUpdateAiConversation1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateAiConversation1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateAiMessageFeedbackRequest = {
    organizationId: string;
    conversationId: string;
    body: AkuityOrganizationV1UpdateAiMessageFeedbackRequest;
  };

  export class OrganizationServiceUpdateAiMessageFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateAiMessageFeedbackError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateAiMessageFeedback1Request = {
    organizationId: string;
    conversationId: string;
    body: AkuityOrganizationV1UpdateAiMessageFeedbackRequest;
  };

  export class OrganizationServiceUpdateAiMessageFeedback1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateAiMessageFeedback1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateArgocdInstancesQuotaRequest = {
    organizationId: string;
    body: AkuityOrganizationV1UpdateArgocdInstancesQuotaRequest;
  };

  export class OrganizationServiceUpdateArgocdInstancesQuotaError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateArgocdInstancesQuotaError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateBillingDetailsRequest = {
    id: string;
    body: AkuityOrganizationV1UpdateBillingDetailsRequest;
  };

  export class OrganizationServiceUpdateBillingDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateBillingDetailsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateCustomRoleRequest = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1UpdateCustomRoleRequest;
  };

  export class OrganizationServiceUpdateCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateKargoInstancesQuotaRequest = {
    organizationId: string;
    body: AkuityOrganizationV1UpdateKargoInstancesQuotaRequest;
  };

  export class OrganizationServiceUpdateKargoInstancesQuotaError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateKargoInstancesQuotaError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateNotificationConfigRequest = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1UpdateNotificationConfigRequest;
  };

  export class OrganizationServiceUpdateNotificationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateNotificationConfigError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateOidcMapRequest = {
    id: string;
    body: AkuityOrganizationV1UpdateOidcMapRequest;
  };

  export class OrganizationServiceUpdateOidcMapError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateOidcMapError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateOrganizationRequest = {
    id: string;
    body: AkuityOrganizationV1UpdateOrganizationRequest;
  };

  export class OrganizationServiceUpdateOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateOrganizationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateOrganizationMemberRoleRequest = {
    id: string;
    memberId: string;
    body: AkuityOrganizationV1UpdateOrganizationMemberRoleRequest;
  };

  export class OrganizationServiceUpdateOrganizationMemberRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateOrganizationMemberRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateSubscriptionRequest = {
    id: string;
    body: AkuityOrganizationV1UpdateSubscriptionRequest;
  };

  export class OrganizationServiceUpdateSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateSubscriptionError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateTeamRequest = {
    organizationId: string;
    name: string;
    body: AkuityOrganizationV1UpdateTeamRequest;
  };

  export class OrganizationServiceUpdateTeamError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateTeamError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateTeamOidcMapRequest = {
    organizationId: string;
    body: AkuityOrganizationV1UpdateTeamOidcMapRequest;
  };

  export class OrganizationServiceUpdateTeamOidcMapError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateTeamOidcMapError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateWorkspaceRequest = {
    organizationId: string;
    id: string;
    body: AkuityOrganizationV1UpdateWorkspaceRequest;
  };

  export class OrganizationServiceUpdateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateWorkspaceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateWorkspaceCustomRoleRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityOrganizationV1UpdateWorkspaceCustomRoleRequest;
  };

  export class OrganizationServiceUpdateWorkspaceCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateWorkspaceCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateWorkspaceMemberRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityOrganizationV1UpdateWorkspaceMemberRequest;
  };

  export class OrganizationServiceUpdateWorkspaceMemberError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateWorkspaceMemberError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceUpdateWorkspaceMembersRequest = {
    organizationId: string;
    workspaceId: string;
    body: AkuityOrganizationV1UpdateWorkspaceMembersRequest;
  };

  export class OrganizationServiceUpdateWorkspaceMembersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceUpdateWorkspaceMembersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type OrganizationServiceVerifyOrganizationDomainsRequest = {
    organizationId: string;
    body: AkuityOrganizationV1VerifyOrganizationDomainsRequest;
  };

  export class OrganizationServiceVerifyOrganizationDomainsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<OrganizationServiceVerifyOrganizationDomainsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }
}
