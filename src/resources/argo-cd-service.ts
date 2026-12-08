import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  akuityArgocdV1AddonMarketplaceInstallRequestSchema,
  type AkuityArgocdV1AddonMarketplaceInstallRequest,
} from "../models/akuity-argocd-v1-addon-marketplace-install-request.js";
import {
  akuityArgocdV1AddonMarketplaceInstallResponseSchema,
  type AkuityArgocdV1AddonMarketplaceInstallResponse,
} from "../models/akuity-argocd-v1-addon-marketplace-install-response.js";
import {
  akuityArgocdV1ApplyInstanceRequestSchema,
  type AkuityArgocdV1ApplyInstanceRequest,
} from "../models/akuity-argocd-v1-apply-instance-request.js";
import {
  akuityArgocdV1ClearAddonStatusSourceHistoryRequestSchema,
  type AkuityArgocdV1ClearAddonStatusSourceHistoryRequest,
} from "../models/akuity-argocd-v1-clear-addon-status-source-history-request.js";
import {
  akuityArgocdV1ClearAddonStatusSourceHistoryResponseSchema,
  type AkuityArgocdV1ClearAddonStatusSourceHistoryResponse,
} from "../models/akuity-argocd-v1-clear-addon-status-source-history-response.js";
import {
  akuityArgocdV1ClusterCommandForSchema,
  type AkuityArgocdV1ClusterCommandFor,
} from "../models/akuity-argocd-v1-cluster-command-for.js";
import {
  akuityArgocdV1CreateInstanceAddonRepoRequestSchema,
  type AkuityArgocdV1CreateInstanceAddonRepoRequest,
} from "../models/akuity-argocd-v1-create-instance-addon-repo-request.js";
import {
  akuityArgocdV1CreateInstanceAddonRepoResponseSchema,
  type AkuityArgocdV1CreateInstanceAddonRepoResponse,
} from "../models/akuity-argocd-v1-create-instance-addon-repo-response.js";
import {
  akuityArgocdV1CreateInstanceClusterRequestSchema,
  type AkuityArgocdV1CreateInstanceClusterRequest,
} from "../models/akuity-argocd-v1-create-instance-cluster-request.js";
import {
  akuityArgocdV1CreateInstanceClusterResponseSchema,
  type AkuityArgocdV1CreateInstanceClusterResponse,
} from "../models/akuity-argocd-v1-create-instance-cluster-response.js";
import {
  akuityArgocdV1CreateInstanceRepoRequestSchema,
  type AkuityArgocdV1CreateInstanceRepoRequest,
} from "../models/akuity-argocd-v1-create-instance-repo-request.js";
import {
  akuityArgocdV1CreateInstanceRepoResponseSchema,
  type AkuityArgocdV1CreateInstanceRepoResponse,
} from "../models/akuity-argocd-v1-create-instance-repo-response.js";
import {
  akuityArgocdV1CreateInstanceRequestSchema,
  type AkuityArgocdV1CreateInstanceRequest,
} from "../models/akuity-argocd-v1-create-instance-request.js";
import {
  akuityArgocdV1CreateInstanceResponseSchema,
  type AkuityArgocdV1CreateInstanceResponse,
} from "../models/akuity-argocd-v1-create-instance-response.js";
import {
  akuityArgocdV1CreateManagedSecretRequestSchema,
  type AkuityArgocdV1CreateManagedSecretRequest,
} from "../models/akuity-argocd-v1-create-managed-secret-request.js";
import {
  akuityArgocdV1ExportInstanceResponseSchema,
  type AkuityArgocdV1ExportInstanceResponse,
} from "../models/akuity-argocd-v1-export-instance-response.js";
import {
  akuityArgocdV1GetAiAssistantUsageStatsRequestSchema,
  type AkuityArgocdV1GetAiAssistantUsageStatsRequest,
} from "../models/akuity-argocd-v1-get-ai-assistant-usage-stats-request.js";
import {
  akuityArgocdV1GetAiAssistantUsageStatsResponseSchema,
  type AkuityArgocdV1GetAiAssistantUsageStatsResponse,
} from "../models/akuity-argocd-v1-get-ai-assistant-usage-stats-response.js";
import {
  akuityArgocdV1GetClusterApiServerCaDataResponseSchema,
  type AkuityArgocdV1GetClusterApiServerCaDataResponse,
} from "../models/akuity-argocd-v1-get-cluster-api-server-ca-data-response.js";
import {
  akuityArgocdV1GetInstanceAddonRepoResponseSchema,
  type AkuityArgocdV1GetInstanceAddonRepoResponse,
} from "../models/akuity-argocd-v1-get-instance-addon-repo-response.js";
import {
  akuityArgocdV1GetInstanceAddonResponseSchema,
  type AkuityArgocdV1GetInstanceAddonResponse,
} from "../models/akuity-argocd-v1-get-instance-addon-response.js";
import {
  akuityArgocdV1GetInstanceAppsetSecretResponseSchema,
  type AkuityArgocdV1GetInstanceAppsetSecretResponse,
} from "../models/akuity-argocd-v1-get-instance-appset-secret-response.js";
import {
  akuityArgocdV1GetInstanceClusterCommandResponseSchema,
  type AkuityArgocdV1GetInstanceClusterCommandResponse,
} from "../models/akuity-argocd-v1-get-instance-cluster-command-response.js";
import {
  akuityArgocdV1GetInstanceClusterInfoResponseSchema,
  type AkuityArgocdV1GetInstanceClusterInfoResponse,
} from "../models/akuity-argocd-v1-get-instance-cluster-info-response.js";
import {
  akuityArgocdV1GetInstanceClusterResponseSchema,
  type AkuityArgocdV1GetInstanceClusterResponse,
} from "../models/akuity-argocd-v1-get-instance-cluster-response.js";
import {
  akuityArgocdV1GetInstanceConfigManagementPluginsResponseSchema,
  type AkuityArgocdV1GetInstanceConfigManagementPluginsResponse,
} from "../models/akuity-argocd-v1-get-instance-config-management-plugins-response.js";
import {
  akuityArgocdV1GetInstanceCssResponseSchema,
  type AkuityArgocdV1GetInstanceCssResponse,
} from "../models/akuity-argocd-v1-get-instance-css-response.js";
import {
  akuityArgocdV1GetInstanceImageUpdaterSettingsResponseSchema,
  type AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse,
} from "../models/akuity-argocd-v1-get-instance-image-updater-settings-response.js";
import {
  akuityArgocdV1GetInstanceNotificationCatalogResponseSchema,
  type AkuityArgocdV1GetInstanceNotificationCatalogResponse,
} from "../models/akuity-argocd-v1-get-instance-notification-catalog-response.js";
import {
  akuityArgocdV1GetInstanceNotificationSettingsResponseSchema,
  type AkuityArgocdV1GetInstanceNotificationSettingsResponse,
} from "../models/akuity-argocd-v1-get-instance-notification-settings-response.js";
import {
  akuityArgocdV1GetInstanceResourceCustomizationsResponseSchema,
  type AkuityArgocdV1GetInstanceResourceCustomizationsResponse,
} from "../models/akuity-argocd-v1-get-instance-resource-customizations-response.js";
import {
  akuityArgocdV1GetInstanceResponseSchema,
  type AkuityArgocdV1GetInstanceResponse,
} from "../models/akuity-argocd-v1-get-instance-response.js";
import {
  akuityArgocdV1GetSyncOperationsEventsRequestSchema,
  type AkuityArgocdV1GetSyncOperationsEventsRequest,
} from "../models/akuity-argocd-v1-get-sync-operations-events-request.js";
import {
  akuityArgocdV1GetSyncOperationsEventsResponseSchema,
  type AkuityArgocdV1GetSyncOperationsEventsResponse,
} from "../models/akuity-argocd-v1-get-sync-operations-events-response.js";
import {
  akuityArgocdV1GetSyncOperationsStatsRequestSchema,
  type AkuityArgocdV1GetSyncOperationsStatsRequest,
} from "../models/akuity-argocd-v1-get-sync-operations-stats-request.js";
import {
  akuityArgocdV1GetSyncOperationsStatsResponseSchema,
  type AkuityArgocdV1GetSyncOperationsStatsResponse,
} from "../models/akuity-argocd-v1-get-sync-operations-stats-response.js";
import {
  akuityArgocdV1ListAddonMarketplaceInstallsRequestSchema,
  type AkuityArgocdV1ListAddonMarketplaceInstallsRequest,
} from "../models/akuity-argocd-v1-list-addon-marketplace-installs-request.js";
import {
  akuityArgocdV1ListAddonMarketplaceInstallsResponseSchema,
  type AkuityArgocdV1ListAddonMarketplaceInstallsResponse,
} from "../models/akuity-argocd-v1-list-addon-marketplace-installs-response.js";
import {
  akuityArgocdV1ListInstanceAccountsResponseSchema,
  type AkuityArgocdV1ListInstanceAccountsResponse,
} from "../models/akuity-argocd-v1-list-instance-accounts-response.js";
import {
  akuityArgocdV1ListInstanceAddonErrorsResponseSchema,
  type AkuityArgocdV1ListInstanceAddonErrorsResponse,
} from "../models/akuity-argocd-v1-list-instance-addon-errors-response.js";
import {
  akuityArgocdV1ListInstanceAddonReposResponseSchema,
  type AkuityArgocdV1ListInstanceAddonReposResponse,
} from "../models/akuity-argocd-v1-list-instance-addon-repos-response.js";
import {
  akuityArgocdV1ListInstanceAddonsResponseSchema,
  type AkuityArgocdV1ListInstanceAddonsResponse,
} from "../models/akuity-argocd-v1-list-instance-addons-response.js";
import {
  akuityArgocdV1ListInstanceClustersResponseSchema,
  type AkuityArgocdV1ListInstanceClustersResponse,
} from "../models/akuity-argocd-v1-list-instance-clusters-response.js";
import {
  akuityArgocdV1ListInstanceManagedSecretsResponseSchema,
  type AkuityArgocdV1ListInstanceManagedSecretsResponse,
} from "../models/akuity-argocd-v1-list-instance-managed-secrets-response.js";
import {
  akuityArgocdV1ListInstanceReposResponseSchema,
  type AkuityArgocdV1ListInstanceReposResponse,
} from "../models/akuity-argocd-v1-list-instance-repos-response.js";
import {
  akuityArgocdV1ListInstanceVersionsResponseSchema,
  type AkuityArgocdV1ListInstanceVersionsResponse,
} from "../models/akuity-argocd-v1-list-instance-versions-response.js";
import {
  akuityArgocdV1ListInstancesResponseSchema,
  type AkuityArgocdV1ListInstancesResponse,
} from "../models/akuity-argocd-v1-list-instances-response.js";
import {
  akuityArgocdV1PatchInstanceAddonResponseSchema,
  type AkuityArgocdV1PatchInstanceAddonResponse,
} from "../models/akuity-argocd-v1-patch-instance-addon-response.js";
import {
  akuityArgocdV1PatchInstanceAppsetSecretRequestSchema,
  type AkuityArgocdV1PatchInstanceAppsetSecretRequest,
} from "../models/akuity-argocd-v1-patch-instance-appset-secret-request.js";
import {
  akuityArgocdV1PatchInstanceImageUpdaterSecretRequestSchema,
  type AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest,
} from "../models/akuity-argocd-v1-patch-instance-image-updater-secret-request.js";
import {
  akuityArgocdV1PatchInstanceNotificationSecretRequestSchema,
  type AkuityArgocdV1PatchInstanceNotificationSecretRequest,
} from "../models/akuity-argocd-v1-patch-instance-notification-secret-request.js";
import {
  akuityArgocdV1PatchInstanceResponseSchema,
  type AkuityArgocdV1PatchInstanceResponse,
} from "../models/akuity-argocd-v1-patch-instance-response.js";
import {
  akuityArgocdV1PatchInstanceSecretRequestSchema,
  type AkuityArgocdV1PatchInstanceSecretRequest,
} from "../models/akuity-argocd-v1-patch-instance-secret-request.js";
import {
  akuityArgocdV1PatchManagedSecretRequestSchema,
  type AkuityArgocdV1PatchManagedSecretRequest,
} from "../models/akuity-argocd-v1-patch-managed-secret-request.js";
import {
  akuityArgocdV1RefreshInstanceAddonRepoRequestSchema,
  type AkuityArgocdV1RefreshInstanceAddonRepoRequest,
} from "../models/akuity-argocd-v1-refresh-instance-addon-repo-request.js";
import {
  akuityArgocdV1RefreshInstanceAddonRepoResponseSchema,
  type AkuityArgocdV1RefreshInstanceAddonRepoResponse,
} from "../models/akuity-argocd-v1-refresh-instance-addon-repo-response.js";
import {
  akuityArgocdV1RefreshInstanceAddonRequestSchema,
  type AkuityArgocdV1RefreshInstanceAddonRequest,
} from "../models/akuity-argocd-v1-refresh-instance-addon-request.js";
import {
  akuityArgocdV1RefreshInstanceAddonResponseSchema,
  type AkuityArgocdV1RefreshInstanceAddonResponse,
} from "../models/akuity-argocd-v1-refresh-instance-addon-response.js";
import {
  akuityArgocdV1RegenerateInstanceAccountPasswordRequestSchema,
  type AkuityArgocdV1RegenerateInstanceAccountPasswordRequest,
} from "../models/akuity-argocd-v1-regenerate-instance-account-password-request.js";
import {
  akuityArgocdV1RegenerateInstanceAccountPasswordResponseSchema,
  type AkuityArgocdV1RegenerateInstanceAccountPasswordResponse,
} from "../models/akuity-argocd-v1-regenerate-instance-account-password-response.js";
import {
  akuityArgocdV1RegenerateManifestsRequestSchema,
  type AkuityArgocdV1RegenerateManifestsRequest,
} from "../models/akuity-argocd-v1-regenerate-manifests-request.js";
import {
  akuityArgocdV1RegenerateManifestsResponseSchema,
  type AkuityArgocdV1RegenerateManifestsResponse,
} from "../models/akuity-argocd-v1-regenerate-manifests-response.js";
import {
  akuityArgocdV1RotateInstanceClusterCredentialsRequestSchema,
  type AkuityArgocdV1RotateInstanceClusterCredentialsRequest,
} from "../models/akuity-argocd-v1-rotate-instance-cluster-credentials-request.js";
import {
  akuityArgocdV1RotateInstanceClusterCredentialsResponseSchema,
  type AkuityArgocdV1RotateInstanceClusterCredentialsResponse,
} from "../models/akuity-argocd-v1-rotate-instance-cluster-credentials-response.js";
import {
  akuityArgocdV1SetClusterMaintenanceModeRequestSchema,
  type AkuityArgocdV1SetClusterMaintenanceModeRequest,
} from "../models/akuity-argocd-v1-set-cluster-maintenance-mode-request.js";
import {
  akuityArgocdV1UpdateAddonMarketplaceInstallRequestSchema,
  type AkuityArgocdV1UpdateAddonMarketplaceInstallRequest,
} from "../models/akuity-argocd-v1-update-addon-marketplace-install-request.js";
import {
  akuityArgocdV1UpdateAddonMarketplaceInstallResponseSchema,
  type AkuityArgocdV1UpdateAddonMarketplaceInstallResponse,
} from "../models/akuity-argocd-v1-update-addon-marketplace-install-response.js";
import {
  akuityArgocdV1UpdateInstanceAccountPasswordRequestSchema,
  type AkuityArgocdV1UpdateInstanceAccountPasswordRequest,
} from "../models/akuity-argocd-v1-update-instance-account-password-request.js";
import {
  akuityArgocdV1UpdateInstanceAddonRequestSchema,
  type AkuityArgocdV1UpdateInstanceAddonRequest,
} from "../models/akuity-argocd-v1-update-instance-addon-request.js";
import {
  akuityArgocdV1UpdateInstanceAddonResponseSchema,
  type AkuityArgocdV1UpdateInstanceAddonResponse,
} from "../models/akuity-argocd-v1-update-instance-addon-response.js";
import {
  akuityArgocdV1UpdateInstanceClusterRequestSchema,
  type AkuityArgocdV1UpdateInstanceClusterRequest,
} from "../models/akuity-argocd-v1-update-instance-cluster-request.js";
import {
  akuityArgocdV1UpdateInstanceClusterResponseSchema,
  type AkuityArgocdV1UpdateInstanceClusterResponse,
} from "../models/akuity-argocd-v1-update-instance-cluster-response.js";
import {
  akuityArgocdV1UpdateInstanceClusterSupportAccessRequestSchema,
  type AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest,
} from "../models/akuity-argocd-v1-update-instance-cluster-support-access-request.js";
import {
  akuityArgocdV1UpdateInstanceClustersAgentVersionRequestSchema,
  type AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest,
} from "../models/akuity-argocd-v1-update-instance-clusters-agent-version-request.js";
import {
  akuityArgocdV1UpdateInstanceClustersRequestSchema,
  type AkuityArgocdV1UpdateInstanceClustersRequest,
} from "../models/akuity-argocd-v1-update-instance-clusters-request.js";
import {
  akuityArgocdV1UpdateInstanceClustersResponseSchema,
  type AkuityArgocdV1UpdateInstanceClustersResponse,
} from "../models/akuity-argocd-v1-update-instance-clusters-response.js";
import {
  akuityArgocdV1UpdateInstanceConfigManagementPluginsRequestSchema,
  type AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest,
} from "../models/akuity-argocd-v1-update-instance-config-management-plugins-request.js";
import {
  akuityArgocdV1UpdateInstanceCssRequestSchema,
  type AkuityArgocdV1UpdateInstanceCssRequest,
} from "../models/akuity-argocd-v1-update-instance-css-request.js";
import {
  akuityArgocdV1UpdateInstanceCssResponseSchema,
  type AkuityArgocdV1UpdateInstanceCssResponse,
} from "../models/akuity-argocd-v1-update-instance-css-response.js";
import {
  akuityArgocdV1UpdateInstanceImageUpdaterConfigRequestSchema,
  type AkuityArgocdV1UpdateInstanceImageUpdaterConfigRequest,
} from "../models/akuity-argocd-v1-update-instance-image-updater-config-request.js";
import {
  akuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequestSchema,
  type AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest,
} from "../models/akuity-argocd-v1-update-instance-image-updater-ssh-config-request.js";
import {
  akuityArgocdV1UpdateInstanceNotificationConfigRequestSchema,
  type AkuityArgocdV1UpdateInstanceNotificationConfigRequest,
} from "../models/akuity-argocd-v1-update-instance-notification-config-request.js";
import {
  akuityArgocdV1UpdateInstanceRequestSchema,
  type AkuityArgocdV1UpdateInstanceRequest,
} from "../models/akuity-argocd-v1-update-instance-request.js";
import {
  akuityArgocdV1UpdateInstanceResourceCustomizationsRequestSchema,
  type AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest,
} from "../models/akuity-argocd-v1-update-instance-resource-customizations-request.js";
import {
  akuityArgocdV1UpdateInstanceResponseSchema,
  type AkuityArgocdV1UpdateInstanceResponse,
} from "../models/akuity-argocd-v1-update-instance-response.js";
import {
  akuityArgocdV1UpdateInstanceWorkspaceRequestSchema,
  type AkuityArgocdV1UpdateInstanceWorkspaceRequest,
} from "../models/akuity-argocd-v1-update-instance-workspace-request.js";
import {
  akuityArgocdV1UpdateManagedSecretRequestSchema,
  type AkuityArgocdV1UpdateManagedSecretRequest,
} from "../models/akuity-argocd-v1-update-managed-secret-request.js";
import {
  akuityArgocdV1UpsertInstanceAccountRequestSchema,
  type AkuityArgocdV1UpsertInstanceAccountRequest,
} from "../models/akuity-argocd-v1-upsert-instance-account-request.js";
import {
  akuityArgocdV1UpsertInstanceAccountResponseSchema,
  type AkuityArgocdV1UpsertInstanceAccountResponse,
} from "../models/akuity-argocd-v1-upsert-instance-account-response.js";
import {
  akuityArgocdV1WatchAddonMarketplaceInstallsResponseSchema,
  type AkuityArgocdV1WatchAddonMarketplaceInstallsResponse,
} from "../models/akuity-argocd-v1-watch-addon-marketplace-installs-response.js";
import {
  akuityArgocdV1WatchInstanceAddonReposResponseSchema,
  type AkuityArgocdV1WatchInstanceAddonReposResponse,
} from "../models/akuity-argocd-v1-watch-instance-addon-repos-response.js";
import {
  akuityArgocdV1WatchInstanceAddonsResponseSchema,
  type AkuityArgocdV1WatchInstanceAddonsResponse,
} from "../models/akuity-argocd-v1-watch-instance-addons-response.js";
import {
  akuityArgocdV1WatchInstanceClustersResponseSchema,
  type AkuityArgocdV1WatchInstanceClustersResponse,
} from "../models/akuity-argocd-v1-watch-instance-clusters-response.js";
import {
  akuityArgocdV1WatchInstancesResponseSchema,
  type AkuityArgocdV1WatchInstancesResponse,
} from "../models/akuity-argocd-v1-watch-instances-response.js";
import { akuityTypesIdV1TypeSchema, type AkuityTypesIdV1Type } from "../models/akuity-types-id-v1-type.js";
import { googleRpcStatusSchema, type GoogleRpcStatus } from "../models/google-rpc-status.js";
import type { Servers } from "../servers.js";

export class ArgoCdService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Addon Marketplace Install
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceAddonMarketplaceInstallError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceAddonMarketplaceInstall(
    request: ArgoCdService.ArgoCdServiceAddonMarketplaceInstallRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1AddonMarketplaceInstallResponse,
    ArgoCdService.ArgoCdServiceAddonMarketplaceInstallError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-marketplace-installs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1AddonMarketplaceInstallRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1AddonMarketplaceInstallResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceAddonMarketplaceInstallError,
      },
      options,
    );
  }

  /**
   * Addon Marketplace Install
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceAddonMarketplaceInstall1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceAddonMarketplaceInstall1(
    request: ArgoCdService.ArgoCdServiceAddonMarketplaceInstall1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1AddonMarketplaceInstallResponse,
    ArgoCdService.ArgoCdServiceAddonMarketplaceInstall1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-marketplace-installs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1AddonMarketplaceInstallRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1AddonMarketplaceInstallResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceAddonMarketplaceInstall1Error,
      },
      options,
    );
  }

  /**
   * Apply Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceApplyInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceApplyInstance(
    request: ArgoCdService.ArgoCdServiceApplyInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceApplyInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}/apply"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1ApplyInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceApplyInstanceError,
      },
      options,
    );
  }

  /**
   * Apply Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceApplyInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceApplyInstance1(
    request: ArgoCdService.ArgoCdServiceApplyInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceApplyInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/apply",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1ApplyInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceApplyInstance1Error,
      },
      options,
    );
  }

  /**
   * Clear Addon Status Source History
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceClearAddonStatusSourceHistory(
    request: ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ClearAddonStatusSourceHistoryResponse,
    ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}/clear-operation-history",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1ClearAddonStatusSourceHistoryRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ClearAddonStatusSourceHistoryResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistoryError,
      },
      options,
    );
  }

  /**
   * Clear Addon Status Source History
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistory1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceClearAddonStatusSourceHistory1(
    request: ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistory1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ClearAddonStatusSourceHistoryResponse,
    ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistory1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}/clear-operation-history",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1ClearAddonStatusSourceHistoryRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ClearAddonStatusSourceHistoryResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceClearAddonStatusSourceHistory1Error,
      },
      options,
    );
  }

  /**
   * Create Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceCreateInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceCreateInstance(
    request: ArgoCdService.ArgoCdServiceCreateInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1CreateInstanceResponse, ArgoCdService.ArgoCdServiceCreateInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1CreateInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1CreateInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceCreateInstanceError,
      },
      options,
    );
  }

  /**
   * Create Instance Addon Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceCreateInstanceAddonRepoError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceCreateInstanceAddonRepo(
    request: ArgoCdService.ArgoCdServiceCreateInstanceAddonRepoRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1CreateInstanceAddonRepoResponse,
    ArgoCdService.ArgoCdServiceCreateInstanceAddonRepoError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1CreateInstanceAddonRepoRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1CreateInstanceAddonRepoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceCreateInstanceAddonRepoError,
      },
      options,
    );
  }

  /**
   * Create Instance Addon Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceCreateInstanceAddonRepo1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceCreateInstanceAddonRepo1(
    request: ArgoCdService.ArgoCdServiceCreateInstanceAddonRepo1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1CreateInstanceAddonRepoResponse,
    ArgoCdService.ArgoCdServiceCreateInstanceAddonRepo1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1CreateInstanceAddonRepoRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1CreateInstanceAddonRepoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceCreateInstanceAddonRepo1Error,
      },
      options,
    );
  }

  /**
   * Create Instance Cluster
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceCreateInstanceClusterError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceCreateInstanceCluster(
    request: ArgoCdService.ArgoCdServiceCreateInstanceClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1CreateInstanceClusterResponse,
    ArgoCdService.ArgoCdServiceCreateInstanceClusterError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1CreateInstanceClusterRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1CreateInstanceClusterResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceCreateInstanceClusterError,
      },
      options,
    );
  }

  /**
   * Create Instance Cluster
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceCreateInstanceCluster1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceCreateInstanceCluster1(
    request: ArgoCdService.ArgoCdServiceCreateInstanceCluster1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1CreateInstanceClusterResponse,
    ArgoCdService.ArgoCdServiceCreateInstanceCluster1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1CreateInstanceClusterRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1CreateInstanceClusterResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceCreateInstanceCluster1Error,
      },
      options,
    );
  }

  /**
   * Create Instance Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceCreateInstanceRepoError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceCreateInstanceRepo(
    request: ArgoCdService.ArgoCdServiceCreateInstanceRepoRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1CreateInstanceRepoResponse,
    ArgoCdService.ArgoCdServiceCreateInstanceRepoError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/repos",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1CreateInstanceRepoRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1CreateInstanceRepoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceCreateInstanceRepoError,
      },
      options,
    );
  }

  /**
   * Create Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceCreateInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceCreateInstance1(
    request: ArgoCdService.ArgoCdServiceCreateInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1CreateInstanceResponse, ArgoCdService.ArgoCdServiceCreateInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1CreateInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1CreateInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceCreateInstance1Error,
      },
      options,
    );
  }

  /**
   * Create Managed Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceCreateManagedSecretError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceCreateManagedSecret(
    request: ArgoCdService.ArgoCdServiceCreateManagedSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceCreateManagedSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1CreateManagedSecretRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceCreateManagedSecretError,
      },
      options,
    );
  }

  /**
   * Delete Addon Marketplace Install
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstallError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteAddonMarketplaceInstall(
    request: ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstallRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstallError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-marketplace-installs/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstallError,
      },
      options,
    );
  }

  /**
   * Delete Addon Marketplace Install
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstall1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteAddonMarketplaceInstall1(
    request: ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstall1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstall1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-marketplace-installs/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteAddonMarketplaceInstall1Error,
      },
      options,
    );
  }

  /**
   * Delete Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstance(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceError,
      },
      options,
    );
  }

  /**
   * Delete Instance Account
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceAccountError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceAccount(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAccountError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts/{name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceAccountError,
      },
      options,
    );
  }

  /**
   * Delete Instance Account
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceAccount1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceAccount1(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceAccount1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAccount1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts/{name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceAccount1Error,
      },
      options,
    );
  }

  /**
   * Delete Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceAddonError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceAddon(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceAddonRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddonError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "instanceName", value: request.instanceName, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceAddonError,
      },
      options,
    );
  }

  /**
   * Delete Instance Addon Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepoError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceAddonRepo(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepoRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepoError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepoError,
      },
      options,
    );
  }

  /**
   * Delete Instance Addon Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepo1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceAddonRepo1(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepo1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepo1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceAddonRepo1Error,
      },
      options,
    );
  }

  /**
   * Delete Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceAddon1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceAddon1(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceAddon1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddon1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_name}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_name", value: request.instanceName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceAddon1Error,
      },
      options,
    );
  }

  /**
   * Delete Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceAddon2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceAddon2(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceAddon2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceAddon2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "instanceName", value: request.instanceName, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceAddon2Error,
      },
      options,
    );
  }

  /**
   * Delete Instance Cluster
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceClusterError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceCluster(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceClusterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceClusterError,
      },
      options,
    );
  }

  /**
   * Delete Instance Cluster
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstanceCluster1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstanceCluster1(
    request: ArgoCdService.ArgoCdServiceDeleteInstanceCluster1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstanceCluster1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstanceCluster1Error,
      },
      options,
    );
  }

  /**
   * Delete Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteInstance1(
    request: ArgoCdService.ArgoCdServiceDeleteInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}",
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
        errorFactory: ArgoCdService.ArgoCdServiceDeleteInstance1Error,
      },
      options,
    );
  }

  /**
   * Delete Managed Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceDeleteManagedSecretError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceDeleteManagedSecret(
    request: ArgoCdService.ArgoCdServiceDeleteManagedSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceDeleteManagedSecretError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets/{name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceDeleteManagedSecretError,
      },
      options,
    );
  }

  /**
   * Export Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceExportInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceExportInstance(
    request: ArgoCdService.ArgoCdServiceExportInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1ExportInstanceResponse, ArgoCdService.ArgoCdServiceExportInstanceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}/export"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          {
            name: "idType",
            value: request.idType,
            schema: s.optional(s.lazy(() => akuityTypesIdV1TypeSchema)),
          },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ExportInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceExportInstanceError,
      },
      options,
    );
  }

  /**
   * Export Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceExportInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceExportInstance1(
    request: ArgoCdService.ArgoCdServiceExportInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1ExportInstanceResponse, ArgoCdService.ArgoCdServiceExportInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/export",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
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
        success: { kind: "json", schema: akuityArgocdV1ExportInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceExportInstance1Error,
      },
      options,
    );
  }

  /**
   * Get AIAssistant Usage Stats
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetAiAssistantUsageStatsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetAiAssistantUsageStats(
    request: ArgoCdService.ArgoCdServiceGetAiAssistantUsageStatsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetAiAssistantUsageStatsResponse,
    ArgoCdService.ArgoCdServiceGetAiAssistantUsageStatsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/ai-assistant-usage-stats",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1GetAiAssistantUsageStatsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetAiAssistantUsageStatsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetAiAssistantUsageStatsError,
      },
      options,
    );
  }

  /**
   * Get Cluster APIServer CAData
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetClusterApiServerCaDataError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetClusterApiServerCaData(
    request: ArgoCdService.ArgoCdServiceGetClusterApiServerCaDataRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetClusterApiServerCaDataResponse,
    ArgoCdService.ArgoCdServiceGetClusterApiServerCaDataError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/utils/cluster-ca-data"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterName", value: request.clusterName, schema: s.optional(s.string()) },
          { name: "server", value: request.server, schema: s.optional(s.string()) },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetClusterApiServerCaDataResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetClusterApiServerCaDataError,
      },
      options,
    );
  }

  /**
   * Get Cluster APIServer CAData
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetClusterApiServerCaData1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetClusterApiServerCaData1(
    request: ArgoCdService.ArgoCdServiceGetClusterApiServerCaData1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetClusterApiServerCaDataResponse,
    ArgoCdService.ArgoCdServiceGetClusterApiServerCaData1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/utils/cluster-ca-data",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "clusterName", value: request.clusterName, schema: s.optional(s.string()) },
          { name: "server", value: request.server, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetClusterApiServerCaDataResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetClusterApiServerCaData1Error,
      },
      options,
    );
  }

  /**
   * Get Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstance(
    request: ArgoCdService.ArgoCdServiceGetInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1GetInstanceResponse, ArgoCdService.ArgoCdServiceGetInstanceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          {
            name: "idType",
            value: request.idType,
            schema: s.optional(s.lazy(() => akuityTypesIdV1TypeSchema)),
          },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceError,
      },
      options,
    );
  }

  /**
   * Get Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceAddonError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceAddon(
    request: ArgoCdService.ArgoCdServiceGetInstanceAddonRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1GetInstanceAddonResponse, ArgoCdService.ArgoCdServiceGetInstanceAddonError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "instanceName", value: request.instanceName, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceAddonError,
      },
      options,
    );
  }

  /**
   * Get Instance Addon Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceAddonRepoError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceAddonRepo(
    request: ArgoCdService.ArgoCdServiceGetInstanceAddonRepoRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceAddonRepoResponse,
    ArgoCdService.ArgoCdServiceGetInstanceAddonRepoError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceAddonRepoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceAddonRepoError,
      },
      options,
    );
  }

  /**
   * Get Instance Addon Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceAddonRepo1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceAddonRepo1(
    request: ArgoCdService.ArgoCdServiceGetInstanceAddonRepo1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceAddonRepoResponse,
    ArgoCdService.ArgoCdServiceGetInstanceAddonRepo1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceAddonRepoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceAddonRepo1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceAddon1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceAddon1(
    request: ArgoCdService.ArgoCdServiceGetInstanceAddon1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1GetInstanceAddonResponse, ArgoCdService.ArgoCdServiceGetInstanceAddon1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_name}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_name", value: request.instanceName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceAddon1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceAddon2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceAddon2(
    request: ArgoCdService.ArgoCdServiceGetInstanceAddon2Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1GetInstanceAddonResponse, ArgoCdService.ArgoCdServiceGetInstanceAddon2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "instanceName", value: request.instanceName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceAddon2Error,
      },
      options,
    );
  }

  /**
   * Get Instance Appset Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceAppsetSecretError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceAppsetSecret(
    request: ArgoCdService.ArgoCdServiceGetInstanceAppsetSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceAppsetSecretResponse,
    ArgoCdService.ArgoCdServiceGetInstanceAppsetSecretError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/appset/secret",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceAppsetSecretResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceAppsetSecretError,
      },
      options,
    );
  }

  /**
   * Get Instance Appset Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceAppsetSecret1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceAppsetSecret1(
    request: ArgoCdService.ArgoCdServiceGetInstanceAppsetSecret1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceAppsetSecretResponse,
    ArgoCdService.ArgoCdServiceGetInstanceAppsetSecret1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/appset/secret",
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceAppsetSecretResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceAppsetSecret1Error,
      },
      options,
    );
  }

  /**
   * Get Instance CSS
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceCssError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceCss(
    request: ArgoCdService.ArgoCdServiceGetInstanceCssRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1GetInstanceCssResponse, ArgoCdService.ArgoCdServiceGetInstanceCssError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}/css"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceCssResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceCssError,
      },
      options,
    );
  }

  /**
   * Get Instance CSS
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceCss1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceCss1(
    request: ArgoCdService.ArgoCdServiceGetInstanceCss1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1GetInstanceCssResponse, ArgoCdService.ArgoCdServiceGetInstanceCss1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/css",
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceCssResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceCss1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Cluster
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceClusterError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceCluster(
    request: ArgoCdService.ArgoCdServiceGetInstanceClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceClusterResponse,
    ArgoCdService.ArgoCdServiceGetInstanceClusterError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          {
            name: "idType",
            value: request.idType,
            schema: s.optional(s.lazy(() => akuityTypesIdV1TypeSchema)),
          },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceClusterResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceClusterError,
      },
      options,
    );
  }

  /**
   * Get Instance Cluster Command
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceClusterCommandError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceClusterCommand(
    request: ArgoCdService.ArgoCdServiceGetInstanceClusterCommandRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceClusterCommandResponse,
    ArgoCdService.ArgoCdServiceGetInstanceClusterCommandError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}/command",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "locationOrigin", value: request.locationOrigin, schema: s.optional(s.string()) },
          { name: "offline", value: request.offline, schema: s.optional(s.boolean()) },
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "skipNamespace", value: request.skipNamespace, schema: s.optional(s.boolean()) },
          {
            name: "commandFor",
            value: request.commandFor,
            schema: s.optional(s.lazy(() => akuityArgocdV1ClusterCommandForSchema)),
          },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceClusterCommandResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceClusterCommandError,
      },
      options,
    );
  }

  /**
   * Get Instance Cluster Command
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceClusterCommand1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceClusterCommand1(
    request: ArgoCdService.ArgoCdServiceGetInstanceClusterCommand1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceClusterCommandResponse,
    ArgoCdService.ArgoCdServiceGetInstanceClusterCommand1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}/command",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "locationOrigin", value: request.locationOrigin, schema: s.optional(s.string()) },
          { name: "offline", value: request.offline, schema: s.optional(s.boolean()) },
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "skipNamespace", value: request.skipNamespace, schema: s.optional(s.boolean()) },
          {
            name: "commandFor",
            value: request.commandFor,
            schema: s.optional(s.lazy(() => akuityArgocdV1ClusterCommandForSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceClusterCommandResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceClusterCommand1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Cluster Info
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceClusterInfoError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceClusterInfo(
    request: ArgoCdService.ArgoCdServiceGetInstanceClusterInfoRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceClusterInfoResponse,
    ArgoCdService.ArgoCdServiceGetInstanceClusterInfoError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}/info",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          {
            name: "idType",
            value: request.idType,
            schema: s.optional(s.lazy(() => akuityTypesIdV1TypeSchema)),
          },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceClusterInfoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceClusterInfoError,
      },
      options,
    );
  }

  /**
   * Get Instance Cluster Info
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceClusterInfo1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceClusterInfo1(
    request: ArgoCdService.ArgoCdServiceGetInstanceClusterInfo1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceClusterInfoResponse,
    ArgoCdService.ArgoCdServiceGetInstanceClusterInfo1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}/info",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceClusterInfoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceClusterInfo1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Cluster Manifests
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceClusterManifestsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceClusterManifests(
    request: ArgoCdService.ArgoCdServiceGetInstanceClusterManifestsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ArgoCdService.ArgoCdServiceGetInstanceClusterManifestsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}/manifests",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          {
            name: "offlineInstallation",
            value: request.offlineInstallation,
            schema: s.optional(s.boolean()),
          },
          { name: "skipNamespace", value: request.skipNamespace, schema: s.optional(s.boolean()) },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceClusterManifestsError,
      },
      options,
    );
  }

  /**
   * Get Instance Cluster Manifests
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceClusterManifests1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceClusterManifests1(
    request: ArgoCdService.ArgoCdServiceGetInstanceClusterManifests1Request,
    options?: RequestOptions,
  ): ApiPromise<string, ArgoCdService.ArgoCdServiceGetInstanceClusterManifests1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}/manifests",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          {
            name: "offlineInstallation",
            value: request.offlineInstallation,
            schema: s.optional(s.boolean()),
          },
          { name: "skipNamespace", value: request.skipNamespace, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceClusterManifests1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Cluster
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceCluster1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceCluster1(
    request: ArgoCdService.ArgoCdServiceGetInstanceCluster1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceClusterResponse,
    ArgoCdService.ArgoCdServiceGetInstanceCluster1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceClusterResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceCluster1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Config Management Plugins
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPluginsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceConfigManagementPlugins(
    request: ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPluginsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceConfigManagementPluginsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPluginsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/config-management-plugins",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceConfigManagementPluginsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPluginsError,
      },
      options,
    );
  }

  /**
   * Get Instance Config Management Plugins
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPlugins1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceConfigManagementPlugins1(
    request: ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPlugins1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceConfigManagementPluginsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPlugins1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/config-management-plugins",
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceConfigManagementPluginsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceConfigManagementPlugins1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Image Updater Settings
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettingsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceImageUpdaterSettings(
    request: ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettingsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/image-updater",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceImageUpdaterSettingsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettingsError,
      },
      options,
    );
  }

  /**
   * Get Instance Image Updater Settings
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettings1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceImageUpdaterSettings1(
    request: ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettings1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceImageUpdaterSettingsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettings1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/image-updater",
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceImageUpdaterSettingsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceImageUpdaterSettings1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Notification Catalog
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalogError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceNotificationCatalog(
    request: ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalogRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceNotificationCatalogResponse,
    ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalogError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/notifications/catalog",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceNotificationCatalogResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalogError,
      },
      options,
    );
  }

  /**
   * Get Instance Notification Catalog
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalog1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceNotificationCatalog1(
    request: ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalog1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceNotificationCatalogResponse,
    ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalog1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/notifications/catalog",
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceNotificationCatalogResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceNotificationCatalog1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Notification Settings
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceNotificationSettingsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceNotificationSettings(
    request: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceNotificationSettingsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceNotificationSettingsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/notifications",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceNotificationSettingsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettingsError,
      },
      options,
    );
  }

  /**
   * Get Instance Notification Settings
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceNotificationSettings1(
    request: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceNotificationSettingsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/notifications",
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceNotificationSettingsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Notification Settings
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceNotificationSettings2(
    request: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings2Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceNotificationSettingsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/{id}/notifications",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceNotificationSettingsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceNotificationSettings2Error,
      },
      options,
    );
  }

  /**
   * Get Instance Resource Customizations
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceResourceCustomizations(
    request: ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceResourceCustomizationsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/resource-customizations",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceResourceCustomizationsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizationsError,
      },
      options,
    );
  }

  /**
   * Get Instance Resource Customizations
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizations1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstanceResourceCustomizations1(
    request: ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizations1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetInstanceResourceCustomizationsResponse,
    ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizations1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/resource-customizations",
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceResourceCustomizationsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstanceResourceCustomizations1Error,
      },
      options,
    );
  }

  /**
   * Get Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstance1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstance1(
    request: ArgoCdService.ArgoCdServiceGetInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1GetInstanceResponse, ArgoCdService.ArgoCdServiceGetInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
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
        success: { kind: "json", schema: akuityArgocdV1GetInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstance1Error,
      },
      options,
    );
  }

  /**
   * Get Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetInstance2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetInstance2(
    request: ArgoCdService.ArgoCdServiceGetInstance2Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1GetInstanceResponse, ArgoCdService.ArgoCdServiceGetInstance2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          {
            name: "idType",
            value: request.idType,
            schema: s.optional(s.lazy(() => akuityTypesIdV1TypeSchema)),
          },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetInstance2Error,
      },
      options,
    );
  }

  /**
   * Get Sync Operations Events
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetSyncOperationsEventsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetSyncOperationsEvents(
    request: ArgoCdService.ArgoCdServiceGetSyncOperationsEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetSyncOperationsEventsResponse,
    ArgoCdService.ArgoCdServiceGetSyncOperationsEventsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/sync-operations-events",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1GetSyncOperationsEventsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetSyncOperationsEventsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetSyncOperationsEventsError,
      },
      options,
    );
  }

  /**
   * Get Sync Operations Events
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetSyncOperationsEvents1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetSyncOperationsEvents1(
    request: ArgoCdService.ArgoCdServiceGetSyncOperationsEvents1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetSyncOperationsEventsResponse,
    ArgoCdService.ArgoCdServiceGetSyncOperationsEvents1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/sync-operations-events",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1GetSyncOperationsEventsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetSyncOperationsEventsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetSyncOperationsEvents1Error,
      },
      options,
    );
  }

  /**
   * Get Sync Operations Stats
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetSyncOperationsStatsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetSyncOperationsStats(
    request: ArgoCdService.ArgoCdServiceGetSyncOperationsStatsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetSyncOperationsStatsResponse,
    ArgoCdService.ArgoCdServiceGetSyncOperationsStatsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/sync-operations-stats",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1GetSyncOperationsStatsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetSyncOperationsStatsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetSyncOperationsStatsError,
      },
      options,
    );
  }

  /**
   * Get Sync Operations Stats
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceGetSyncOperationsStats1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceGetSyncOperationsStats1(
    request: ArgoCdService.ArgoCdServiceGetSyncOperationsStats1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1GetSyncOperationsStatsResponse,
    ArgoCdService.ArgoCdServiceGetSyncOperationsStats1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/sync-operations-stats",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1GetSyncOperationsStatsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1GetSyncOperationsStatsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceGetSyncOperationsStats1Error,
      },
      options,
    );
  }

  /**
   * List Addon Marketplace Installs
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListAddonMarketplaceInstallsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListAddonMarketplaceInstalls(
    request: ArgoCdService.ArgoCdServiceListAddonMarketplaceInstallsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListAddonMarketplaceInstallsResponse,
    ArgoCdService.ArgoCdServiceListAddonMarketplaceInstallsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/list-addon-marketplace-installs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1ListAddonMarketplaceInstallsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListAddonMarketplaceInstallsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListAddonMarketplaceInstallsError,
      },
      options,
    );
  }

  /**
   * List Addon Marketplace Installs
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListAddonMarketplaceInstalls1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListAddonMarketplaceInstalls1(
    request: ArgoCdService.ArgoCdServiceListAddonMarketplaceInstalls1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListAddonMarketplaceInstallsResponse,
    ArgoCdService.ArgoCdServiceListAddonMarketplaceInstalls1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/list-addon-marketplace-installs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1ListAddonMarketplaceInstallsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListAddonMarketplaceInstallsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListAddonMarketplaceInstalls1Error,
      },
      options,
    );
  }

  /**
   * List Instance Accounts
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceAccountsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceAccounts(
    request: ArgoCdService.ArgoCdServiceListInstanceAccountsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceAccountsResponse,
    ArgoCdService.ArgoCdServiceListInstanceAccountsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceAccountsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceAccountsError,
      },
      options,
    );
  }

  /**
   * List Instance Accounts
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceAccounts1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceAccounts1(
    request: ArgoCdService.ArgoCdServiceListInstanceAccounts1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceAccountsResponse,
    ArgoCdService.ArgoCdServiceListInstanceAccounts1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceAccountsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceAccounts1Error,
      },
      options,
    );
  }

  /**
   * List Instance Addon Errors
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceAddonErrorsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceAddonErrors(
    request: ArgoCdService.ArgoCdServiceListInstanceAddonErrorsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceAddonErrorsResponse,
    ArgoCdService.ArgoCdServiceListInstanceAddonErrorsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-errors/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceAddonErrorsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceAddonErrorsError,
      },
      options,
    );
  }

  /**
   * List Instance Addon Errors
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceAddonErrors1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceAddonErrors1(
    request: ArgoCdService.ArgoCdServiceListInstanceAddonErrors1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceAddonErrorsResponse,
    ArgoCdService.ArgoCdServiceListInstanceAddonErrors1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-errors/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceAddonErrorsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceAddonErrors1Error,
      },
      options,
    );
  }

  /**
   * List Instance Addon Repos
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceAddonReposError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceAddonRepos(
    request: ArgoCdService.ArgoCdServiceListInstanceAddonReposRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceAddonReposResponse,
    ArgoCdService.ArgoCdServiceListInstanceAddonReposError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceAddonReposResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceAddonReposError,
      },
      options,
    );
  }

  /**
   * List Instance Addon Repos
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceAddonRepos1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceAddonRepos1(
    request: ArgoCdService.ArgoCdServiceListInstanceAddonRepos1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceAddonReposResponse,
    ArgoCdService.ArgoCdServiceListInstanceAddonRepos1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceAddonReposResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceAddonRepos1Error,
      },
      options,
    );
  }

  /**
   * List Instance Addons
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceAddonsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceAddons(
    request: ArgoCdService.ArgoCdServiceListInstanceAddonsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceAddonsResponse,
    ArgoCdService.ArgoCdServiceListInstanceAddonsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceAddonsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceAddonsError,
      },
      options,
    );
  }

  /**
   * List Instance Addons
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceAddons1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceAddons1(
    request: ArgoCdService.ArgoCdServiceListInstanceAddons1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceAddonsResponse,
    ArgoCdService.ArgoCdServiceListInstanceAddons1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceAddonsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceAddons1Error,
      },
      options,
    );
  }

  /**
   * List Instance Clusters
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceClustersError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceClusters(
    request: ArgoCdService.ArgoCdServiceListInstanceClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceClustersResponse,
    ArgoCdService.ArgoCdServiceListInstanceClustersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceClustersResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceClustersError,
      },
      options,
    );
  }

  /**
   * List Instance Clusters
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceClusters1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceClusters1(
    request: ArgoCdService.ArgoCdServiceListInstanceClusters1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceClustersResponse,
    ArgoCdService.ArgoCdServiceListInstanceClusters1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceClustersResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceClusters1Error,
      },
      options,
    );
  }

  /**
   * List Instance Managed Secrets
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceManagedSecretsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceManagedSecrets(
    request: ArgoCdService.ArgoCdServiceListInstanceManagedSecretsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceManagedSecretsResponse,
    ArgoCdService.ArgoCdServiceListInstanceManagedSecretsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceManagedSecretsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceManagedSecretsError,
      },
      options,
    );
  }

  /**
   * List Instance Repos
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceReposError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceRepos(
    request: ArgoCdService.ArgoCdServiceListInstanceReposRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1ListInstanceReposResponse, ArgoCdService.ArgoCdServiceListInstanceReposError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/repos",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceReposResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceReposError,
      },
      options,
    );
  }

  /**
   * List Instance Versions
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstanceVersionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstanceVersions(
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1ListInstanceVersionsResponse,
    ArgoCdService.ArgoCdServiceListInstanceVersionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/argocd/versions"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstanceVersionsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstanceVersionsError,
      },
      options,
    );
  }

  /**
   * List Instances
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstancesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstances(
    request: ArgoCdService.ArgoCdServiceListInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1ListInstancesResponse, ArgoCdService.ArgoCdServiceListInstancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstancesResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstancesError,
      },
      options,
    );
  }

  /**
   * List Instances
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstances1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstances1(
    request: ArgoCdService.ArgoCdServiceListInstances1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1ListInstancesResponse, ArgoCdService.ArgoCdServiceListInstances1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstancesResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstances1Error,
      },
      options,
    );
  }

  /**
   * List Instances
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceListInstances2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceListInstances2(
    request: ArgoCdService.ArgoCdServiceListInstances2Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1ListInstancesResponse, ArgoCdService.ArgoCdServiceListInstances2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1ListInstancesResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceListInstances2Error,
      },
      options,
    );
  }

  /**
   * Patch Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstance(
    request: ArgoCdService.ArgoCdServicePatchInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1PatchInstanceResponse, ArgoCdService.ArgoCdServicePatchInstanceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1PatchInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceError,
      },
      options,
    );
  }

  /**
   * Patch Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceAddonError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceAddon(
    request: ArgoCdService.ArgoCdServicePatchInstanceAddonRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1PatchInstanceAddonResponse,
    ArgoCdService.ArgoCdServicePatchInstanceAddonError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1PatchInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceAddonError,
      },
      options,
    );
  }

  /**
   * Patch Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceAddon1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceAddon1(
    request: ArgoCdService.ArgoCdServicePatchInstanceAddon1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1PatchInstanceAddonResponse,
    ArgoCdService.ArgoCdServicePatchInstanceAddon1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1PatchInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceAddon1Error,
      },
      options,
    );
  }

  /**
   * Patch Instance Appset Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceAppsetSecretError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceAppsetSecret(
    request: ArgoCdService.ArgoCdServicePatchInstanceAppsetSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceAppsetSecretError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/appset/secret",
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
          schema: akuityArgocdV1PatchInstanceAppsetSecretRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceAppsetSecretError,
      },
      options,
    );
  }

  /**
   * Patch Instance Appset Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceAppsetSecret1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceAppsetSecret1(
    request: ArgoCdService.ArgoCdServicePatchInstanceAppsetSecret1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceAppsetSecret1Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/appset/secret",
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
          schema: akuityArgocdV1PatchInstanceAppsetSecretRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceAppsetSecret1Error,
      },
      options,
    );
  }

  /**
   * Patch Instance Image Updater Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecretError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceImageUpdaterSecret(
    request: ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecretError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/image-updater/secret",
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
          schema: akuityArgocdV1PatchInstanceImageUpdaterSecretRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecretError,
      },
      options,
    );
  }

  /**
   * Patch Instance Image Updater Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecret1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceImageUpdaterSecret1(
    request: ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecret1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecret1Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/image-updater/secret",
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
          schema: akuityArgocdV1PatchInstanceImageUpdaterSecretRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceImageUpdaterSecret1Error,
      },
      options,
    );
  }

  /**
   * Patch Instance Notification Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceNotificationSecretError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceNotificationSecret(
    request: ArgoCdService.ArgoCdServicePatchInstanceNotificationSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceNotificationSecretError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/notifications/secret",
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
          schema: akuityArgocdV1PatchInstanceNotificationSecretRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceNotificationSecretError,
      },
      options,
    );
  }

  /**
   * Patch Instance Notification Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceNotificationSecret1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceNotificationSecret1(
    request: ArgoCdService.ArgoCdServicePatchInstanceNotificationSecret1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceNotificationSecret1Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/notifications/secret",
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
          schema: akuityArgocdV1PatchInstanceNotificationSecretRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceNotificationSecret1Error,
      },
      options,
    );
  }

  /**
   * Patch Instance Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceSecretError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceSecret(
    request: ArgoCdService.ArgoCdServicePatchInstanceSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceSecretError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}/secret"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1PatchInstanceSecretRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceSecretError,
      },
      options,
    );
  }

  /**
   * Patch Instance Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstanceSecret1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstanceSecret1(
    request: ArgoCdService.ArgoCdServicePatchInstanceSecret1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchInstanceSecret1Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/secret",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1PatchInstanceSecretRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstanceSecret1Error,
      },
      options,
    );
  }

  /**
   * Patch Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstance1(
    request: ArgoCdService.ArgoCdServicePatchInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1PatchInstanceResponse, ArgoCdService.ArgoCdServicePatchInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1PatchInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstance1Error,
      },
      options,
    );
  }

  /**
   * Patch Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchInstance2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchInstance2(
    request: ArgoCdService.ArgoCdServicePatchInstance2Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1PatchInstanceResponse, ArgoCdService.ArgoCdServicePatchInstance2Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/argocd/instances/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1PatchInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServicePatchInstance2Error,
      },
      options,
    );
  }

  /**
   * Patch Managed Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServicePatchManagedSecretError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServicePatchManagedSecret(
    request: ArgoCdService.ArgoCdServicePatchManagedSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServicePatchManagedSecretError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets/{name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1PatchManagedSecretRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServicePatchManagedSecretError,
      },
      options,
    );
  }

  /**
   * Refresh Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRefreshInstanceAddonError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRefreshInstanceAddon(
    request: ArgoCdService.ArgoCdServiceRefreshInstanceAddonRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RefreshInstanceAddonResponse,
    ArgoCdService.ArgoCdServiceRefreshInstanceAddonError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}/refresh",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1RefreshInstanceAddonRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RefreshInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRefreshInstanceAddonError,
      },
      options,
    );
  }

  /**
   * Refresh Instance Addon Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepoError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRefreshInstanceAddonRepo(
    request: ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepoRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RefreshInstanceAddonRepoResponse,
    ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepoError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos/{id}/refresh",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1RefreshInstanceAddonRepoRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RefreshInstanceAddonRepoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepoError,
      },
      options,
    );
  }

  /**
   * Refresh Instance Addon Repo
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepo1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRefreshInstanceAddonRepo1(
    request: ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepo1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RefreshInstanceAddonRepoResponse,
    ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepo1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos/{id}/refresh",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1RefreshInstanceAddonRepoRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RefreshInstanceAddonRepoResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRefreshInstanceAddonRepo1Error,
      },
      options,
    );
  }

  /**
   * Refresh Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRefreshInstanceAddon1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRefreshInstanceAddon1(
    request: ArgoCdService.ArgoCdServiceRefreshInstanceAddon1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RefreshInstanceAddonResponse,
    ArgoCdService.ArgoCdServiceRefreshInstanceAddon1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}/refresh",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1RefreshInstanceAddonRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RefreshInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRefreshInstanceAddon1Error,
      },
      options,
    );
  }

  /**
   * Regenerate Instance Account Password
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPasswordError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRegenerateInstanceAccountPassword(
    request: ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPasswordRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RegenerateInstanceAccountPasswordResponse,
    ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPasswordError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts/{name}/regenerate-password",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1RegenerateInstanceAccountPasswordRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RegenerateInstanceAccountPasswordResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPasswordError,
      },
      options,
    );
  }

  /**
   * Regenerate Instance Account Password
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPassword1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRegenerateInstanceAccountPassword1(
    request: ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPassword1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RegenerateInstanceAccountPasswordResponse,
    ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPassword1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts/{name}/regenerate-password",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1RegenerateInstanceAccountPasswordRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RegenerateInstanceAccountPasswordResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRegenerateInstanceAccountPassword1Error,
      },
      options,
    );
  }

  /**
   * Regenerate Manifests
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRegenerateManifestsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRegenerateManifests(
    request: ArgoCdService.ArgoCdServiceRegenerateManifestsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RegenerateManifestsResponse,
    ArgoCdService.ArgoCdServiceRegenerateManifestsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/regenerate-manifests",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1RegenerateManifestsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RegenerateManifestsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRegenerateManifestsError,
      },
      options,
    );
  }

  /**
   * Regenerate Manifests
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRegenerateManifests1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRegenerateManifests1(
    request: ArgoCdService.ArgoCdServiceRegenerateManifests1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RegenerateManifestsResponse,
    ArgoCdService.ArgoCdServiceRegenerateManifests1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/regenerate-manifests",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1RegenerateManifestsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RegenerateManifestsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRegenerateManifests1Error,
      },
      options,
    );
  }

  /**
   * Rotate Instance Cluster Credentials
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentialsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRotateInstanceClusterCredentials(
    request: ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RotateInstanceClusterCredentialsResponse,
    ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentialsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/rotate-credentials",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1RotateInstanceClusterCredentialsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RotateInstanceClusterCredentialsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentialsError,
      },
      options,
    );
  }

  /**
   * Rotate Instance Cluster Credentials
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentials1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceRotateInstanceClusterCredentials1(
    request: ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentials1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1RotateInstanceClusterCredentialsResponse,
    ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentials1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/rotate-credentials",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1RotateInstanceClusterCredentialsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1RotateInstanceClusterCredentialsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceRotateInstanceClusterCredentials1Error,
      },
      options,
    );
  }

  /**
   * Set Cluster Maintenance Mode
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceSetClusterMaintenanceModeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceSetClusterMaintenanceMode(
    request: ArgoCdService.ArgoCdServiceSetClusterMaintenanceModeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceSetClusterMaintenanceModeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/set-maintenance-mode",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1SetClusterMaintenanceModeRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceSetClusterMaintenanceModeError,
      },
      options,
    );
  }

  /**
   * Set Cluster Maintenance Mode
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceSetClusterMaintenanceMode1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceSetClusterMaintenanceMode1(
    request: ArgoCdService.ArgoCdServiceSetClusterMaintenanceMode1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceSetClusterMaintenanceMode1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/set-maintenance-mode",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1SetClusterMaintenanceModeRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceSetClusterMaintenanceMode1Error,
      },
      options,
    );
  }

  /**
   * Update Addon Marketplace Install
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstallError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateAddonMarketplaceInstall(
    request: ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstallRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpdateAddonMarketplaceInstallResponse,
    ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstallError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-marketplace-installs/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1UpdateAddonMarketplaceInstallRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateAddonMarketplaceInstallResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstallError,
      },
      options,
    );
  }

  /**
   * Update Addon Marketplace Install
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstall1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateAddonMarketplaceInstall1(
    request: ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstall1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpdateAddonMarketplaceInstallResponse,
    ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstall1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addon-marketplace-installs/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1UpdateAddonMarketplaceInstallRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateAddonMarketplaceInstallResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateAddonMarketplaceInstall1Error,
      },
      options,
    );
  }

  /**
   * Update Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstance(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1UpdateInstanceResponse, ArgoCdService.ArgoCdServiceUpdateInstanceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceError,
      },
      options,
    );
  }

  /**
   * Update Instance Account Password
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceAccountPasswordError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceAccountPassword(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceAccountPasswordRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceAccountPasswordError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts/{name}/password",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1UpdateInstanceAccountPasswordRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceAccountPasswordError,
      },
      options,
    );
  }

  /**
   * Update Instance Account Password
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceAccountPassword1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceAccountPassword1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceAccountPassword1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceAccountPassword1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts/{name}/password",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1UpdateInstanceAccountPasswordRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceAccountPassword1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceAddonError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceAddon(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceAddonRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpdateInstanceAddonResponse,
    ArgoCdService.ArgoCdServiceUpdateInstanceAddonError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateInstanceAddonRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceAddonError,
      },
      options,
    );
  }

  /**
   * Update Instance Addon
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceAddon1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceAddon1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceAddon1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpdateInstanceAddonResponse,
    ArgoCdService.ArgoCdServiceUpdateInstanceAddon1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/orgs/{organization_id}/argocd/instances/{instance_id}/addons/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateInstanceAddonRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceAddonResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceAddon1Error,
      },
      options,
    );
  }

  /**
   * Update Instance CSS
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceCssError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceCss(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceCssRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1UpdateInstanceCssResponse, ArgoCdService.ArgoCdServiceUpdateInstanceCssError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}/css"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateInstanceCssRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceCssResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceCssError,
      },
      options,
    );
  }

  /**
   * Update Instance CSS
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceCss1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceCss1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceCss1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1UpdateInstanceCssResponse, ArgoCdService.ArgoCdServiceUpdateInstanceCss1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/css",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateInstanceCssRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceCssResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceCss1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Cluster
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceClusterError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceCluster(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpdateInstanceClusterResponse,
    ArgoCdService.ArgoCdServiceUpdateInstanceClusterError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateInstanceClusterRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceClusterResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceClusterError,
      },
      options,
    );
  }

  /**
   * Update Instance Cluster Support Access
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccessError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceClusterSupportAccess(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccessError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/{id}/support-access",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1UpdateInstanceClusterSupportAccessRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccessError,
      },
      options,
    );
  }

  /**
   * Update Instance Cluster Support Access
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccess1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceClusterSupportAccess1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccess1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccess1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}/support-access",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1UpdateInstanceClusterSupportAccessRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceClusterSupportAccess1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Cluster
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceCluster1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceCluster1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceCluster1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpdateInstanceClusterResponse,
    ArgoCdService.ArgoCdServiceUpdateInstanceCluster1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateInstanceClusterRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceClusterResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceCluster1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Clusters
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceClustersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceClusters(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpdateInstanceClustersResponse,
    ArgoCdService.ArgoCdServiceUpdateInstanceClustersError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}/clusters"),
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
          schema: akuityArgocdV1UpdateInstanceClustersRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceClustersResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceClustersError,
      },
      options,
    );
  }

  /**
   * Update Instance Clusters Agent Version
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceClustersAgentVersion(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/clusters/agent-version",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1UpdateInstanceClustersAgentVersionRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersionError,
      },
      options,
    );
  }

  /**
   * Update Instance Clusters Agent Version
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersion1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceClustersAgentVersion1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersion1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersion1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters/agent-version",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityArgocdV1UpdateInstanceClustersAgentVersionRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceClustersAgentVersion1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Clusters
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceClusters1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceClusters1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceClusters1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpdateInstanceClustersResponse,
    ArgoCdService.ArgoCdServiceUpdateInstanceClusters1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/clusters",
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
          schema: akuityArgocdV1UpdateInstanceClustersRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceClustersResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceClusters1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Config Management Plugins
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPluginsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceConfigManagementPlugins(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPluginsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPluginsError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/config-management-plugins",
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
          schema: akuityArgocdV1UpdateInstanceConfigManagementPluginsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPluginsError,
      },
      options,
    );
  }

  /**
   * Update Instance Config Management Plugins
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPlugins1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceConfigManagementPlugins1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPlugins1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPlugins1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/config-management-plugins",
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
          schema: akuityArgocdV1UpdateInstanceConfigManagementPluginsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceConfigManagementPlugins1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Image Updater Config
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfigError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceImageUpdaterConfig(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfigError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/image-updater/config",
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
          schema: akuityArgocdV1UpdateInstanceImageUpdaterConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfigError,
      },
      options,
    );
  }

  /**
   * Update Instance Image Updater Config
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfig1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceImageUpdaterConfig1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfig1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfig1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/image-updater/config",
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
          schema: akuityArgocdV1UpdateInstanceImageUpdaterConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterConfig1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Image Updater SSHConfig
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfigError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceImageUpdaterSshConfig(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/image-updater/ssh-config",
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
          schema: akuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfigError,
      },
      options,
    );
  }

  /**
   * Update Instance Image Updater SSHConfig
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceImageUpdaterSshConfig1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/image-updater/ssh-config",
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
          schema: akuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Notification Config
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfigError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceNotificationConfig(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfigError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/notifications",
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
          schema: akuityArgocdV1UpdateInstanceNotificationConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfigError,
      },
      options,
    );
  }

  /**
   * Update Instance Notification Config
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfig1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceNotificationConfig1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfig1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfig1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/notifications",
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
          schema: akuityArgocdV1UpdateInstanceNotificationConfigRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceNotificationConfig1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Resource Customizations
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizationsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceResourceCustomizations(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizationsError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{id}/resource-customizations",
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
          schema: akuityArgocdV1UpdateInstanceResourceCustomizationsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizationsError,
      },
      options,
    );
  }

  /**
   * Update Instance Resource Customizations
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizations1Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceResourceCustomizations1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizations1Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizations1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/resource-customizations",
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
          schema: akuityArgocdV1UpdateInstanceResourceCustomizationsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceResourceCustomizations1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Workspace
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceWorkspaceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceWorkspace(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/argocd/instances/{id}/transfer"),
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
          schema: akuityArgocdV1UpdateInstanceWorkspaceRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceWorkspaceError,
      },
      options,
    );
  }

  /**
   * Update Instance Workspace
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstanceWorkspace1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstanceWorkspace1(
    request: ArgoCdService.ArgoCdServiceUpdateInstanceWorkspace1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateInstanceWorkspace1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}/transfer",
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
          schema: akuityArgocdV1UpdateInstanceWorkspaceRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstanceWorkspace1Error,
      },
      options,
    );
  }

  /**
   * Update Instance
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateInstance1(
    request: ArgoCdService.ArgoCdServiceUpdateInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1UpdateInstanceResponse, ArgoCdService.ArgoCdServiceUpdateInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{id}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpdateInstanceResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateInstance1Error,
      },
      options,
    );
  }

  /**
   * Update Managed Secret
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpdateManagedSecretError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpdateManagedSecret(
    request: ArgoCdService.ArgoCdServiceUpdateManagedSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ArgoCdService.ArgoCdServiceUpdateManagedSecretError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/managed-secrets/{name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpdateManagedSecretRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ArgoCdService.ArgoCdServiceUpdateManagedSecretError,
      },
      options,
    );
  }

  /**
   * Upsert Instance Account
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpsertInstanceAccountError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpsertInstanceAccount(
    request: ArgoCdService.ArgoCdServiceUpsertInstanceAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpsertInstanceAccountResponse,
    ArgoCdService.ArgoCdServiceUpsertInstanceAccountError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/argocd/instances/{instance_id}/accounts/{name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpsertInstanceAccountRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpsertInstanceAccountResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpsertInstanceAccountError,
      },
      options,
    );
  }

  /**
   * Upsert Instance Account
   *
   * @returns OK
   *
   * @throws {@link ArgoCdService.ArgoCdServiceUpsertInstanceAccount1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceUpsertInstanceAccount1(
    request: ArgoCdService.ArgoCdServiceUpsertInstanceAccount1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1UpsertInstanceAccountResponse,
    ArgoCdService.ArgoCdServiceUpsertInstanceAccount1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/accounts/{name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityArgocdV1UpsertInstanceAccountRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1UpsertInstanceAccountResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceUpsertInstanceAccount1Error,
      },
      options,
    );
  }

  /**
   * Watch Addon Marketplace Installs
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstallsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchAddonMarketplaceInstalls(
    request: ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstallsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1WatchAddonMarketplaceInstallsResponse,
    ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstallsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-marketplace-installs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchAddonMarketplaceInstallsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstallsError,
      },
      options,
    );
  }

  /**
   * Watch Addon Marketplace Installs
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstalls1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchAddonMarketplaceInstalls1(
    request: ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstalls1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1WatchAddonMarketplaceInstallsResponse,
    ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstalls1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/stream/orgs/{organization_id}/argocd/instances/{instance_id}/addon-marketplace-installs",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchAddonMarketplaceInstallsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchAddonMarketplaceInstalls1Error,
      },
      options,
    );
  }

  /**
   * Watch Instance Addon Repos
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchInstanceAddonReposError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchInstanceAddonRepos(
    request: ArgoCdService.ArgoCdServiceWatchInstanceAddonReposRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1WatchInstanceAddonReposResponse,
    ArgoCdService.ArgoCdServiceWatchInstanceAddonReposError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addon-repos",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [{ name: "addonRepoId", value: request.addonRepoId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchInstanceAddonReposResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchInstanceAddonReposError,
      },
      options,
    );
  }

  /**
   * Watch Instance Addon Repos
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchInstanceAddonRepos1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchInstanceAddonRepos1(
    request: ArgoCdService.ArgoCdServiceWatchInstanceAddonRepos1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1WatchInstanceAddonReposResponse,
    ArgoCdService.ArgoCdServiceWatchInstanceAddonRepos1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/stream/orgs/{organization_id}/argocd/instances/{instance_id}/addon-repos",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "addonRepoId", value: request.addonRepoId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchInstanceAddonReposResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchInstanceAddonRepos1Error,
      },
      options,
    );
  }

  /**
   * Watch Instance Addons
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchInstanceAddonsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchInstanceAddons(
    request: ArgoCdService.ArgoCdServiceWatchInstanceAddonsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1WatchInstanceAddonsResponse,
    ArgoCdService.ArgoCdServiceWatchInstanceAddonsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/addons",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [{ name: "addonId", value: request.addonId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchInstanceAddonsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchInstanceAddonsError,
      },
      options,
    );
  }

  /**
   * Watch Instance Addons
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchInstanceAddons1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchInstanceAddons1(
    request: ArgoCdService.ArgoCdServiceWatchInstanceAddons1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1WatchInstanceAddonsResponse,
    ArgoCdService.ArgoCdServiceWatchInstanceAddons1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/addons/stream/orgs/{organization_id}/argocd/instances/{instance_id}/addons",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
          { name: "addonId", value: request.addonId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchInstanceAddonsResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchInstanceAddons1Error,
      },
      options,
    );
  }

  /**
   * Watch Instance Clusters
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchInstanceClustersError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchInstanceClusters(
    request: ArgoCdService.ArgoCdServiceWatchInstanceClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1WatchInstanceClustersResponse,
    ArgoCdService.ArgoCdServiceWatchInstanceClustersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/argocd/instances/{instance_id}/clusters",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "minClusterName", value: request.minClusterName, schema: s.optional(s.string()) },
          { name: "maxClusterName", value: request.maxClusterName, schema: s.optional(s.string()) },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchInstanceClustersResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchInstanceClustersError,
      },
      options,
    );
  }

  /**
   * Watch Instance Clusters
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchInstanceClusters1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchInstanceClusters1(
    request: ArgoCdService.ArgoCdServiceWatchInstanceClusters1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityArgocdV1WatchInstanceClustersResponse,
    ArgoCdService.ArgoCdServiceWatchInstanceClusters1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances/{instance_id}/clusters",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "clusterId", value: request.clusterId, schema: s.optional(s.string()) },
          { name: "minClusterName", value: request.minClusterName, schema: s.optional(s.string()) },
          { name: "maxClusterName", value: request.maxClusterName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchInstanceClustersResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchInstanceClusters1Error,
      },
      options,
    );
  }

  /**
   * Watch Instances
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchInstancesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchInstances(
    request: ArgoCdService.ArgoCdServiceWatchInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1WatchInstancesResponse, ArgoCdService.ArgoCdServiceWatchInstancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/stream/orgs/{organization_id}/argocd/instances"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchInstancesResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchInstancesError,
      },
      options,
    );
  }

  /**
   * Watch Instances
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ArgoCdService.ArgoCdServiceWatchInstances1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  argoCdServiceWatchInstances1(
    request: ArgoCdService.ArgoCdServiceWatchInstances1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityArgocdV1WatchInstancesResponse, ArgoCdService.ArgoCdServiceWatchInstances1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/argocd/instances",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [{ name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityArgocdV1WatchInstancesResponseSchema },
        errorFactory: ArgoCdService.ArgoCdServiceWatchInstances1Error,
      },
      options,
    );
  }
}

export namespace ArgoCdService {
  export type ArgoCdServiceAddonMarketplaceInstallRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1AddonMarketplaceInstallRequest;
  };

  export class ArgoCdServiceAddonMarketplaceInstallError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceAddonMarketplaceInstallError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceAddonMarketplaceInstall1Request = {
    organizationId: string;
    instanceId: string;
    body: AkuityArgocdV1AddonMarketplaceInstallRequest;
  };

  export class ArgoCdServiceAddonMarketplaceInstall1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceAddonMarketplaceInstall1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceApplyInstanceRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1ApplyInstanceRequest;
  };

  export class ArgoCdServiceApplyInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceApplyInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceApplyInstance1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1ApplyInstanceRequest;
  };

  export class ArgoCdServiceApplyInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceApplyInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceClearAddonStatusSourceHistoryRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1ClearAddonStatusSourceHistoryRequest;
  };

  export class ArgoCdServiceClearAddonStatusSourceHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceClearAddonStatusSourceHistoryError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceClearAddonStatusSourceHistory1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1ClearAddonStatusSourceHistoryRequest;
  };

  export class ArgoCdServiceClearAddonStatusSourceHistory1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceClearAddonStatusSourceHistory1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceCreateInstanceRequest = {
    organizationId: string;
    body: AkuityArgocdV1CreateInstanceRequest;
  };

  export class ArgoCdServiceCreateInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceCreateInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceCreateInstanceAddonRepoRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1CreateInstanceAddonRepoRequest;
  };

  export class ArgoCdServiceCreateInstanceAddonRepoError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceCreateInstanceAddonRepoError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceCreateInstanceAddonRepo1Request = {
    organizationId: string;
    instanceId: string;
    body: AkuityArgocdV1CreateInstanceAddonRepoRequest;
  };

  export class ArgoCdServiceCreateInstanceAddonRepo1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceCreateInstanceAddonRepo1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceCreateInstanceClusterRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityArgocdV1CreateInstanceClusterRequest;
  };

  export class ArgoCdServiceCreateInstanceClusterError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceCreateInstanceClusterError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceCreateInstanceCluster1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1CreateInstanceClusterRequest;
  };

  export class ArgoCdServiceCreateInstanceCluster1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceCreateInstanceCluster1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceCreateInstanceRepoRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1CreateInstanceRepoRequest;
  };

  export class ArgoCdServiceCreateInstanceRepoError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceCreateInstanceRepoError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceCreateInstance1Request = {
    organizationId: string;
    workspaceId: string;
    body: AkuityArgocdV1CreateInstanceRequest;
  };

  export class ArgoCdServiceCreateInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceCreateInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceCreateManagedSecretRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1CreateManagedSecretRequest;
  };

  export class ArgoCdServiceCreateManagedSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceCreateManagedSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteAddonMarketplaceInstallRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
  };

  export class ArgoCdServiceDeleteAddonMarketplaceInstallError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteAddonMarketplaceInstallError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteAddonMarketplaceInstall1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceDeleteAddonMarketplaceInstall1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteAddonMarketplaceInstall1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceDeleteInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceAccountRequest = {
    organizationId: string;
    instanceId: string;
    name: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceDeleteInstanceAccountError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceAccountError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceAccount1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    name: string;
  };

  export class ArgoCdServiceDeleteInstanceAccount1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceAccount1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceAddonRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    instanceName?: string;
  };

  export class ArgoCdServiceDeleteInstanceAddonError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceAddonError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceAddonRepoRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
  };

  export class ArgoCdServiceDeleteInstanceAddonRepoError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceAddonRepoError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceAddonRepo1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceDeleteInstanceAddonRepo1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceAddonRepo1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceAddon1Request = {
    organizationId: string;
    instanceName: string;
    id: string;
    workspaceId?: string;
    instanceId?: string;
  };

  export class ArgoCdServiceDeleteInstanceAddon1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceAddon1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceAddon2Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
    instanceName?: string;
  };

  export class ArgoCdServiceDeleteInstanceAddon2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceAddon2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceClusterRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceDeleteInstanceClusterError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceClusterError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstanceCluster1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
  };

  export class ArgoCdServiceDeleteInstanceCluster1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstanceCluster1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteInstance1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ArgoCdServiceDeleteInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceDeleteManagedSecretRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    name: string;
  };

  export class ArgoCdServiceDeleteManagedSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceDeleteManagedSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceExportInstanceRequest = {
    organizationId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
    workspaceId?: string;
  };

  export class ArgoCdServiceExportInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceExportInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceExportInstance1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
  };

  export class ArgoCdServiceExportInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceExportInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetAiAssistantUsageStatsRequest = {
    organizationId: string;
    body: AkuityArgocdV1GetAiAssistantUsageStatsRequest;
  };

  export class ArgoCdServiceGetAiAssistantUsageStatsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetAiAssistantUsageStatsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetClusterApiServerCaDataRequest = {
    organizationId: string;
    instanceId?: string;
    clusterName?: string;
    server?: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetClusterApiServerCaDataError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetClusterApiServerCaDataError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetClusterApiServerCaData1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId?: string;
    clusterName?: string;
    server?: string;
  };

  export class ArgoCdServiceGetClusterApiServerCaData1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetClusterApiServerCaData1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceRequest = {
    organizationId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceAddonRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    instanceName?: string;
  };

  export class ArgoCdServiceGetInstanceAddonError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceAddonError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceAddonRepoRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
  };

  export class ArgoCdServiceGetInstanceAddonRepoError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceAddonRepoError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceAddonRepo1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceAddonRepo1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceAddonRepo1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceAddon1Request = {
    organizationId: string;
    instanceName: string;
    id: string;
    workspaceId?: string;
    instanceId?: string;
  };

  export class ArgoCdServiceGetInstanceAddon1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceAddon1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceAddon2Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
    instanceName?: string;
  };

  export class ArgoCdServiceGetInstanceAddon2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceAddon2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceAppsetSecretRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceAppsetSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceAppsetSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceAppsetSecret1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ArgoCdServiceGetInstanceAppsetSecret1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceAppsetSecret1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceCssRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceCssError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceCssError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceCss1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ArgoCdServiceGetInstanceCss1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceCss1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceClusterRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceClusterError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceClusterError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceClusterCommandRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    locationOrigin?: string;
    offline?: boolean;
    type?: string;
    skipNamespace?: boolean;
    commandFor?: AkuityArgocdV1ClusterCommandFor;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceClusterCommandError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceClusterCommandError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceClusterCommand1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    locationOrigin?: string;
    offline?: boolean;
    type?: string;
    skipNamespace?: boolean;
    commandFor?: AkuityArgocdV1ClusterCommandFor;
  };

  export class ArgoCdServiceGetInstanceClusterCommand1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceClusterCommand1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceClusterInfoRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceClusterInfoError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceClusterInfoError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceClusterInfo1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
  };

  export class ArgoCdServiceGetInstanceClusterInfo1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceClusterInfo1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceClusterManifestsRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    offlineInstallation?: boolean;
    skipNamespace?: boolean;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceClusterManifestsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceClusterManifestsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceClusterManifests1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    offlineInstallation?: boolean;
    skipNamespace?: boolean;
  };

  export class ArgoCdServiceGetInstanceClusterManifests1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceClusterManifests1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceCluster1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
  };

  export class ArgoCdServiceGetInstanceCluster1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceCluster1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceConfigManagementPluginsRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceConfigManagementPluginsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceConfigManagementPluginsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceConfigManagementPlugins1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ArgoCdServiceGetInstanceConfigManagementPlugins1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceConfigManagementPlugins1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceImageUpdaterSettingsRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceImageUpdaterSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceImageUpdaterSettingsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceImageUpdaterSettings1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ArgoCdServiceGetInstanceImageUpdaterSettings1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceImageUpdaterSettings1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceNotificationCatalogRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceNotificationCatalogError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceNotificationCatalogError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceNotificationCatalog1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ArgoCdServiceGetInstanceNotificationCatalog1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceNotificationCatalog1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceNotificationSettingsRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceNotificationSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceNotificationSettingsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceNotificationSettings1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ArgoCdServiceGetInstanceNotificationSettings1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceNotificationSettings1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceNotificationSettings2Request = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceNotificationSettings2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceNotificationSettings2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceResourceCustomizationsRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstanceResourceCustomizationsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceResourceCustomizationsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstanceResourceCustomizations1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ArgoCdServiceGetInstanceResourceCustomizations1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstanceResourceCustomizations1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstance1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
  };

  export class ArgoCdServiceGetInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetInstance2Request = {
    organizationId: string;
    id: string;
    idType?: AkuityTypesIdV1Type;
    workspaceId?: string;
  };

  export class ArgoCdServiceGetInstance2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetInstance2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetSyncOperationsEventsRequest = {
    organizationId: string;
    body: AkuityArgocdV1GetSyncOperationsEventsRequest;
  };

  export class ArgoCdServiceGetSyncOperationsEventsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetSyncOperationsEventsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetSyncOperationsEvents1Request = {
    organizationId: string;
    body: AkuityArgocdV1GetSyncOperationsEventsRequest;
  };

  export class ArgoCdServiceGetSyncOperationsEvents1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetSyncOperationsEvents1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetSyncOperationsStatsRequest = {
    organizationId: string;
    body: AkuityArgocdV1GetSyncOperationsStatsRequest;
  };

  export class ArgoCdServiceGetSyncOperationsStatsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetSyncOperationsStatsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceGetSyncOperationsStats1Request = {
    organizationId: string;
    body: AkuityArgocdV1GetSyncOperationsStatsRequest;
  };

  export class ArgoCdServiceGetSyncOperationsStats1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceGetSyncOperationsStats1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListAddonMarketplaceInstallsRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1ListAddonMarketplaceInstallsRequest;
  };

  export class ArgoCdServiceListAddonMarketplaceInstallsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListAddonMarketplaceInstallsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListAddonMarketplaceInstalls1Request = {
    organizationId: string;
    instanceId: string;
    body: AkuityArgocdV1ListAddonMarketplaceInstallsRequest;
  };

  export class ArgoCdServiceListAddonMarketplaceInstalls1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListAddonMarketplaceInstalls1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceAccountsRequest = {
    organizationId: string;
    instanceId: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceListInstanceAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceAccountsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceAccounts1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
  };

  export class ArgoCdServiceListInstanceAccounts1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceAccounts1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceAddonErrorsRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    limit?: number;
    offset?: number;
  };

  export class ArgoCdServiceListInstanceAddonErrorsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceAddonErrorsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceAddonErrors1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
    limit?: number;
    offset?: number;
  };

  export class ArgoCdServiceListInstanceAddonErrors1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceAddonErrors1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceAddonReposRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    limit?: number;
    offset?: number;
  };

  export class ArgoCdServiceListInstanceAddonReposError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceAddonReposError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceAddonRepos1Request = {
    organizationId: string;
    instanceId: string;
    workspaceId?: string;
    limit?: number;
    offset?: number;
  };

  export class ArgoCdServiceListInstanceAddonRepos1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceAddonRepos1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceAddonsRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    limit?: number;
    offset?: number;
  };

  export class ArgoCdServiceListInstanceAddonsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceAddonsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceAddons1Request = {
    organizationId: string;
    instanceId: string;
    workspaceId?: string;
    limit?: number;
    offset?: number;
  };

  export class ArgoCdServiceListInstanceAddons1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceAddons1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceClustersRequest = {
    organizationId: string;
    instanceId: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceListInstanceClustersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceClustersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceClusters1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
  };

  export class ArgoCdServiceListInstanceClusters1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceClusters1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceManagedSecretsRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
  };

  export class ArgoCdServiceListInstanceManagedSecretsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceManagedSecretsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstanceReposRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
  };

  export class ArgoCdServiceListInstanceReposError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceReposError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class ArgoCdServiceListInstanceVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstanceVersionsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstancesRequest = {
    organizationId: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceListInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstancesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstances1Request = {
    organizationId: string;
    workspaceId: string;
  };

  export class ArgoCdServiceListInstances1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstances1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceListInstances2Request = {
    organizationId: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceListInstances2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceListInstances2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceRequest = {
    organizationId: string;
    id: string;
    body: Record<string, unknown>;
  };

  export class ArgoCdServicePatchInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceAddonRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: Record<string, unknown>;
  };

  export class ArgoCdServicePatchInstanceAddonError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceAddonError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceAddon1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: Record<string, unknown>;
  };

  export class ArgoCdServicePatchInstanceAddon1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceAddon1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceAppsetSecretRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1PatchInstanceAppsetSecretRequest;
  };

  export class ArgoCdServicePatchInstanceAppsetSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceAppsetSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceAppsetSecret1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1PatchInstanceAppsetSecretRequest;
  };

  export class ArgoCdServicePatchInstanceAppsetSecret1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceAppsetSecret1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceImageUpdaterSecretRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest;
  };

  export class ArgoCdServicePatchInstanceImageUpdaterSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceImageUpdaterSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceImageUpdaterSecret1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest;
  };

  export class ArgoCdServicePatchInstanceImageUpdaterSecret1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceImageUpdaterSecret1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceNotificationSecretRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1PatchInstanceNotificationSecretRequest;
  };

  export class ArgoCdServicePatchInstanceNotificationSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceNotificationSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceNotificationSecret1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1PatchInstanceNotificationSecretRequest;
  };

  export class ArgoCdServicePatchInstanceNotificationSecret1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceNotificationSecret1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceSecretRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1PatchInstanceSecretRequest;
  };

  export class ArgoCdServicePatchInstanceSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstanceSecret1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1PatchInstanceSecretRequest;
  };

  export class ArgoCdServicePatchInstanceSecret1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstanceSecret1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstance1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: Record<string, unknown>;
  };

  export class ArgoCdServicePatchInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchInstance2Request = {
    organizationId: string;
    id: string;
    body: Record<string, unknown>;
  };

  export class ArgoCdServicePatchInstance2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchInstance2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServicePatchManagedSecretRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    name: string;
    body: AkuityArgocdV1PatchManagedSecretRequest;
  };

  export class ArgoCdServicePatchManagedSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServicePatchManagedSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRefreshInstanceAddonRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1RefreshInstanceAddonRequest;
  };

  export class ArgoCdServiceRefreshInstanceAddonError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRefreshInstanceAddonError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRefreshInstanceAddonRepoRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1RefreshInstanceAddonRepoRequest;
  };

  export class ArgoCdServiceRefreshInstanceAddonRepoError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRefreshInstanceAddonRepoError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRefreshInstanceAddonRepo1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1RefreshInstanceAddonRepoRequest;
  };

  export class ArgoCdServiceRefreshInstanceAddonRepo1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRefreshInstanceAddonRepo1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRefreshInstanceAddon1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1RefreshInstanceAddonRequest;
  };

  export class ArgoCdServiceRefreshInstanceAddon1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRefreshInstanceAddon1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRegenerateInstanceAccountPasswordRequest = {
    organizationId: string;
    instanceId: string;
    name: string;
    body: AkuityArgocdV1RegenerateInstanceAccountPasswordRequest;
  };

  export class ArgoCdServiceRegenerateInstanceAccountPasswordError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRegenerateInstanceAccountPasswordError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRegenerateInstanceAccountPassword1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    name: string;
    body: AkuityArgocdV1RegenerateInstanceAccountPasswordRequest;
  };

  export class ArgoCdServiceRegenerateInstanceAccountPassword1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRegenerateInstanceAccountPassword1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRegenerateManifestsRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityArgocdV1RegenerateManifestsRequest;
  };

  export class ArgoCdServiceRegenerateManifestsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRegenerateManifestsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRegenerateManifests1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1RegenerateManifestsRequest;
  };

  export class ArgoCdServiceRegenerateManifests1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRegenerateManifests1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRotateInstanceClusterCredentialsRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityArgocdV1RotateInstanceClusterCredentialsRequest;
  };

  export class ArgoCdServiceRotateInstanceClusterCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRotateInstanceClusterCredentialsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceRotateInstanceClusterCredentials1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1RotateInstanceClusterCredentialsRequest;
  };

  export class ArgoCdServiceRotateInstanceClusterCredentials1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceRotateInstanceClusterCredentials1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceSetClusterMaintenanceModeRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityArgocdV1SetClusterMaintenanceModeRequest;
  };

  export class ArgoCdServiceSetClusterMaintenanceModeError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceSetClusterMaintenanceModeError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceSetClusterMaintenanceMode1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1SetClusterMaintenanceModeRequest;
  };

  export class ArgoCdServiceSetClusterMaintenanceMode1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceSetClusterMaintenanceMode1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateAddonMarketplaceInstallRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1UpdateAddonMarketplaceInstallRequest;
  };

  export class ArgoCdServiceUpdateAddonMarketplaceInstallError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateAddonMarketplaceInstallError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateAddonMarketplaceInstall1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1UpdateAddonMarketplaceInstallRequest;
  };

  export class ArgoCdServiceUpdateAddonMarketplaceInstall1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateAddonMarketplaceInstall1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceRequest;
  };

  export class ArgoCdServiceUpdateInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceAccountPasswordRequest = {
    organizationId: string;
    instanceId: string;
    name: string;
    body: AkuityArgocdV1UpdateInstanceAccountPasswordRequest;
  };

  export class ArgoCdServiceUpdateInstanceAccountPasswordError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceAccountPasswordError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceAccountPassword1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    name: string;
    body: AkuityArgocdV1UpdateInstanceAccountPasswordRequest;
  };

  export class ArgoCdServiceUpdateInstanceAccountPassword1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceAccountPassword1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceAddonRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceAddonRequest;
  };

  export class ArgoCdServiceUpdateInstanceAddonError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceAddonError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceAddon1Request = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceAddonRequest;
  };

  export class ArgoCdServiceUpdateInstanceAddon1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceAddon1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceCssRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceCssRequest;
  };

  export class ArgoCdServiceUpdateInstanceCssError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceCssError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceCss1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceCssRequest;
  };

  export class ArgoCdServiceUpdateInstanceCss1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceCss1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceClusterRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceClusterRequest;
  };

  export class ArgoCdServiceUpdateInstanceClusterError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceClusterError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceClusterSupportAccessRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest;
  };

  export class ArgoCdServiceUpdateInstanceClusterSupportAccessError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceClusterSupportAccessError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceClusterSupportAccess1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest;
  };

  export class ArgoCdServiceUpdateInstanceClusterSupportAccess1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceClusterSupportAccess1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceCluster1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceClusterRequest;
  };

  export class ArgoCdServiceUpdateInstanceCluster1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceCluster1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceClustersRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceClustersRequest;
  };

  export class ArgoCdServiceUpdateInstanceClustersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceClustersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceClustersAgentVersionRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest;
  };

  export class ArgoCdServiceUpdateInstanceClustersAgentVersionError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceClustersAgentVersionError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceClustersAgentVersion1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest;
  };

  export class ArgoCdServiceUpdateInstanceClustersAgentVersion1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceClustersAgentVersion1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceClusters1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceClustersRequest;
  };

  export class ArgoCdServiceUpdateInstanceClusters1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceClusters1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceConfigManagementPluginsRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest;
  };

  export class ArgoCdServiceUpdateInstanceConfigManagementPluginsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceConfigManagementPluginsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceConfigManagementPlugins1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest;
  };

  export class ArgoCdServiceUpdateInstanceConfigManagementPlugins1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceConfigManagementPlugins1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceImageUpdaterConfigRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceImageUpdaterConfigRequest;
  };

  export class ArgoCdServiceUpdateInstanceImageUpdaterConfigError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceImageUpdaterConfigError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceImageUpdaterConfig1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceImageUpdaterConfigRequest;
  };

  export class ArgoCdServiceUpdateInstanceImageUpdaterConfig1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceImageUpdaterConfig1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceImageUpdaterSshConfigRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest;
  };

  export class ArgoCdServiceUpdateInstanceImageUpdaterSshConfigError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceImageUpdaterSshConfigError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceImageUpdaterSshConfigRequest;
  };

  export class ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceImageUpdaterSshConfig1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceNotificationConfigRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceNotificationConfigRequest;
  };

  export class ArgoCdServiceUpdateInstanceNotificationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceNotificationConfigError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceNotificationConfig1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceNotificationConfigRequest;
  };

  export class ArgoCdServiceUpdateInstanceNotificationConfig1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceNotificationConfig1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceResourceCustomizationsRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest;
  };

  export class ArgoCdServiceUpdateInstanceResourceCustomizationsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceResourceCustomizationsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceResourceCustomizations1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest;
  };

  export class ArgoCdServiceUpdateInstanceResourceCustomizations1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceResourceCustomizations1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceWorkspaceRequest = {
    organizationId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceWorkspaceRequest;
  };

  export class ArgoCdServiceUpdateInstanceWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceWorkspaceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstanceWorkspace1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceWorkspaceRequest;
  };

  export class ArgoCdServiceUpdateInstanceWorkspace1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstanceWorkspace1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateInstance1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityArgocdV1UpdateInstanceRequest;
  };

  export class ArgoCdServiceUpdateInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpdateManagedSecretRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    name: string;
    body: AkuityArgocdV1UpdateManagedSecretRequest;
  };

  export class ArgoCdServiceUpdateManagedSecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpdateManagedSecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpsertInstanceAccountRequest = {
    organizationId: string;
    instanceId: string;
    name: string;
    body: AkuityArgocdV1UpsertInstanceAccountRequest;
  };

  export class ArgoCdServiceUpsertInstanceAccountError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpsertInstanceAccountError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceUpsertInstanceAccount1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    name: string;
    body: AkuityArgocdV1UpsertInstanceAccountRequest;
  };

  export class ArgoCdServiceUpsertInstanceAccount1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceUpsertInstanceAccount1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchAddonMarketplaceInstallsRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
  };

  export class ArgoCdServiceWatchAddonMarketplaceInstallsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchAddonMarketplaceInstallsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchAddonMarketplaceInstalls1Request = {
    organizationId: string;
    instanceId: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceWatchAddonMarketplaceInstalls1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchAddonMarketplaceInstalls1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchInstanceAddonReposRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    addonRepoId?: string;
  };

  export class ArgoCdServiceWatchInstanceAddonReposError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchInstanceAddonReposError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchInstanceAddonRepos1Request = {
    organizationId: string;
    instanceId: string;
    workspaceId?: string;
    addonRepoId?: string;
  };

  export class ArgoCdServiceWatchInstanceAddonRepos1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchInstanceAddonRepos1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchInstanceAddonsRequest = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    addonId?: string;
  };

  export class ArgoCdServiceWatchInstanceAddonsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchInstanceAddonsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchInstanceAddons1Request = {
    organizationId: string;
    instanceId: string;
    workspaceId?: string;
    addonId?: string;
  };

  export class ArgoCdServiceWatchInstanceAddons1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchInstanceAddons1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchInstanceClustersRequest = {
    organizationId: string;
    instanceId: string;
    clusterId?: string;
    minClusterName?: string;
    maxClusterName?: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceWatchInstanceClustersError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchInstanceClustersError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchInstanceClusters1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    clusterId?: string;
    minClusterName?: string;
    maxClusterName?: string;
  };

  export class ArgoCdServiceWatchInstanceClusters1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchInstanceClusters1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchInstancesRequest = {
    organizationId: string;
    instanceId?: string;
    workspaceId?: string;
  };

  export class ArgoCdServiceWatchInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchInstancesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ArgoCdServiceWatchInstances1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId?: string;
  };

  export class ArgoCdServiceWatchInstances1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArgoCdServiceWatchInstances1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }
}
