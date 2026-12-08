import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  akuityKargoV1ApplyKargoInstanceRequestSchema,
  type AkuityKargoV1ApplyKargoInstanceRequest,
} from "../models/akuity-kargo-v1-apply-kargo-instance-request.js";
import {
  akuityKargoV1CreateKargoInstanceAgentRequestSchema,
  type AkuityKargoV1CreateKargoInstanceAgentRequest,
} from "../models/akuity-kargo-v1-create-kargo-instance-agent-request.js";
import {
  akuityKargoV1CreateKargoInstanceAgentResponseSchema,
  type AkuityKargoV1CreateKargoInstanceAgentResponse,
} from "../models/akuity-kargo-v1-create-kargo-instance-agent-response.js";
import {
  akuityKargoV1CreateKargoInstanceRequestSchema,
  type AkuityKargoV1CreateKargoInstanceRequest,
} from "../models/akuity-kargo-v1-create-kargo-instance-request.js";
import {
  akuityKargoV1CreateKargoInstanceResponseSchema,
  type AkuityKargoV1CreateKargoInstanceResponse,
} from "../models/akuity-kargo-v1-create-kargo-instance-response.js";
import {
  akuityKargoV1ExportKargoInstanceResponseSchema,
  type AkuityKargoV1ExportKargoInstanceResponse,
} from "../models/akuity-kargo-v1-export-kargo-instance-response.js";
import {
  akuityKargoV1GetInstanceAgentCommandResponseSchema,
  type AkuityKargoV1GetInstanceAgentCommandResponse,
} from "../models/akuity-kargo-v1-get-instance-agent-command-response.js";
import {
  akuityKargoV1GetKargoInstanceAgentResponseSchema,
  type AkuityKargoV1GetKargoInstanceAgentResponse,
} from "../models/akuity-kargo-v1-get-kargo-instance-agent-response.js";
import {
  akuityKargoV1GetKargoInstanceResponseSchema,
  type AkuityKargoV1GetKargoInstanceResponse,
} from "../models/akuity-kargo-v1-get-kargo-instance-response.js";
import {
  akuityKargoV1GetPromotionEventsRequestSchema,
  type AkuityKargoV1GetPromotionEventsRequest,
} from "../models/akuity-kargo-v1-get-promotion-events-request.js";
import {
  akuityKargoV1GetPromotionEventsResponseSchema,
  type AkuityKargoV1GetPromotionEventsResponse,
} from "../models/akuity-kargo-v1-get-promotion-events-response.js";
import {
  akuityKargoV1GetPromotionStatsRequestSchema,
  type AkuityKargoV1GetPromotionStatsRequest,
} from "../models/akuity-kargo-v1-get-promotion-stats-request.js";
import {
  akuityKargoV1GetPromotionStatsResponseSchema,
  type AkuityKargoV1GetPromotionStatsResponse,
} from "../models/akuity-kargo-v1-get-promotion-stats-response.js";
import {
  akuityKargoV1GetStageSpecificStatsRequestSchema,
  type AkuityKargoV1GetStageSpecificStatsRequest,
} from "../models/akuity-kargo-v1-get-stage-specific-stats-request.js";
import {
  akuityKargoV1GetStageSpecificStatsResponseSchema,
  type AkuityKargoV1GetStageSpecificStatsResponse,
} from "../models/akuity-kargo-v1-get-stage-specific-stats-response.js";
import {
  akuityKargoV1ListKargoInstanceAgentsResponseSchema,
  type AkuityKargoV1ListKargoInstanceAgentsResponse,
} from "../models/akuity-kargo-v1-list-kargo-instance-agents-response.js";
import {
  akuityKargoV1ListKargoInstancesResponseSchema,
  type AkuityKargoV1ListKargoInstancesResponse,
} from "../models/akuity-kargo-v1-list-kargo-instances-response.js";
import {
  akuityKargoV1PatchKargoInstanceResponseSchema,
  type AkuityKargoV1PatchKargoInstanceResponse,
} from "../models/akuity-kargo-v1-patch-kargo-instance-response.js";
import {
  akuityKargoV1RegenerateManifestsRequestSchema,
  type AkuityKargoV1RegenerateManifestsRequest,
} from "../models/akuity-kargo-v1-regenerate-manifests-request.js";
import {
  akuityKargoV1RegenerateManifestsResponseSchema,
  type AkuityKargoV1RegenerateManifestsResponse,
} from "../models/akuity-kargo-v1-regenerate-manifests-response.js";
import {
  akuityKargoV1RotateInstanceAgentCredentialsRequestSchema,
  type AkuityKargoV1RotateInstanceAgentCredentialsRequest,
} from "../models/akuity-kargo-v1-rotate-instance-agent-credentials-request.js";
import {
  akuityKargoV1RotateInstanceAgentCredentialsResponseSchema,
  type AkuityKargoV1RotateInstanceAgentCredentialsResponse,
} from "../models/akuity-kargo-v1-rotate-instance-agent-credentials-response.js";
import {
  akuityKargoV1SetAgentMaintenanceModeRequestSchema,
  type AkuityKargoV1SetAgentMaintenanceModeRequest,
} from "../models/akuity-kargo-v1-set-agent-maintenance-mode-request.js";
import {
  akuityKargoV1UpdateInstanceAgentVersionRequestSchema,
  type AkuityKargoV1UpdateInstanceAgentVersionRequest,
} from "../models/akuity-kargo-v1-update-instance-agent-version-request.js";
import {
  akuityKargoV1UpdateKargoInstanceAgentRequestSchema,
  type AkuityKargoV1UpdateKargoInstanceAgentRequest,
} from "../models/akuity-kargo-v1-update-kargo-instance-agent-request.js";
import {
  akuityKargoV1UpdateKargoInstanceAgentResponseSchema,
  type AkuityKargoV1UpdateKargoInstanceAgentResponse,
} from "../models/akuity-kargo-v1-update-kargo-instance-agent-response.js";
import {
  akuityKargoV1UpdateKargoInstanceAgentsRequestSchema,
  type AkuityKargoV1UpdateKargoInstanceAgentsRequest,
} from "../models/akuity-kargo-v1-update-kargo-instance-agents-request.js";
import {
  akuityKargoV1UpdateKargoInstanceWorkspaceRequestSchema,
  type AkuityKargoV1UpdateKargoInstanceWorkspaceRequest,
} from "../models/akuity-kargo-v1-update-kargo-instance-workspace-request.js";
import {
  akuityKargoV1UpdateKargoInstanceWorkspaceResponseSchema,
  type AkuityKargoV1UpdateKargoInstanceWorkspaceResponse,
} from "../models/akuity-kargo-v1-update-kargo-instance-workspace-response.js";
import {
  akuityKargoV1WatchKargoInstanceAgentsResponseSchema,
  type AkuityKargoV1WatchKargoInstanceAgentsResponse,
} from "../models/akuity-kargo-v1-watch-kargo-instance-agents-response.js";
import {
  akuityKargoV1WatchKargoInstancesResponseSchema,
  type AkuityKargoV1WatchKargoInstancesResponse,
} from "../models/akuity-kargo-v1-watch-kargo-instances-response.js";
import { googleRpcStatusSchema, type GoogleRpcStatus } from "../models/google-rpc-status.js";
import type { Servers } from "../servers.js";

export class KargoService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Apply Kargo Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceApplyKargoInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceApplyKargoInstance(
    request: KargoService.KargoServiceApplyKargoInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceApplyKargoInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}/apply",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1ApplyKargoInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: KargoService.KargoServiceApplyKargoInstanceError,
      },
      options,
    );
  }

  /**
   * Create Kargo Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceCreateKargoInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceCreateKargoInstance(
    request: KargoService.KargoServiceCreateKargoInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1CreateKargoInstanceResponse, KargoService.KargoServiceCreateKargoInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo/instances"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1CreateKargoInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1CreateKargoInstanceResponseSchema },
        errorFactory: KargoService.KargoServiceCreateKargoInstanceError,
      },
      options,
    );
  }

  /**
   * Create Kargo Instance Agent
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceCreateKargoInstanceAgentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceCreateKargoInstanceAgent(
    request: KargoService.KargoServiceCreateKargoInstanceAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1CreateKargoInstanceAgentResponse,
    KargoService.KargoServiceCreateKargoInstanceAgentError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents",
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
          schema: akuityKargoV1CreateKargoInstanceAgentRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityKargoV1CreateKargoInstanceAgentResponseSchema },
        errorFactory: KargoService.KargoServiceCreateKargoInstanceAgentError,
      },
      options,
    );
  }

  /**
   * Create Kargo Instance Agent
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceCreateKargoInstanceAgent1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceCreateKargoInstanceAgent1(
    request: KargoService.KargoServiceCreateKargoInstanceAgent1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1CreateKargoInstanceAgentResponse,
    KargoService.KargoServiceCreateKargoInstanceAgent1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents",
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
          schema: akuityKargoV1CreateKargoInstanceAgentRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityKargoV1CreateKargoInstanceAgentResponseSchema },
        errorFactory: KargoService.KargoServiceCreateKargoInstanceAgent1Error,
      },
      options,
    );
  }

  /**
   * Create Kargo Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceCreateKargoInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceCreateKargoInstance1(
    request: KargoService.KargoServiceCreateKargoInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1CreateKargoInstanceResponse,
    KargoService.KargoServiceCreateKargoInstance1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1CreateKargoInstanceRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1CreateKargoInstanceResponseSchema },
        errorFactory: KargoService.KargoServiceCreateKargoInstance1Error,
      },
      options,
    );
  }

  /**
   * Delete Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceDeleteInstanceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceDeleteInstance(
    request: KargoService.KargoServiceDeleteInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceDeleteInstanceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo/instances/{id}"),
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
        errorFactory: KargoService.KargoServiceDeleteInstanceError,
      },
      options,
    );
  }

  /**
   * Delete Instance Agent
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceDeleteInstanceAgentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceDeleteInstanceAgent(
    request: KargoService.KargoServiceDeleteInstanceAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceDeleteInstanceAgentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}",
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
        errorFactory: KargoService.KargoServiceDeleteInstanceAgentError,
      },
      options,
    );
  }

  /**
   * Delete Instance Agent
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceDeleteInstanceAgent1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceDeleteInstanceAgent1(
    request: KargoService.KargoServiceDeleteInstanceAgent1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceDeleteInstanceAgent1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}",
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
        errorFactory: KargoService.KargoServiceDeleteInstanceAgent1Error,
      },
      options,
    );
  }

  /**
   * Delete Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceDeleteInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceDeleteInstance1(
    request: KargoService.KargoServiceDeleteInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceDeleteInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}",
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
        errorFactory: KargoService.KargoServiceDeleteInstance1Error,
      },
      options,
    );
  }

  /**
   * Export Kargo Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceExportKargoInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceExportKargoInstance(
    request: KargoService.KargoServiceExportKargoInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1ExportKargoInstanceResponse, KargoService.KargoServiceExportKargoInstanceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}/export",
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
        success: { kind: "json", schema: akuityKargoV1ExportKargoInstanceResponseSchema },
        errorFactory: KargoService.KargoServiceExportKargoInstanceError,
      },
      options,
    );
  }

  /**
   * Get Instance Agent Command
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetInstanceAgentCommandError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetInstanceAgentCommand(
    request: KargoService.KargoServiceGetInstanceAgentCommandRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1GetInstanceAgentCommandResponse,
    KargoService.KargoServiceGetInstanceAgentCommandError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}/command",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "locationOrigin", value: request.locationOrigin, schema: s.optional(s.string()) },
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "skipNamespace", value: request.skipNamespace, schema: s.optional(s.boolean()) },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetInstanceAgentCommandResponseSchema },
        errorFactory: KargoService.KargoServiceGetInstanceAgentCommandError,
      },
      options,
    );
  }

  /**
   * Get Instance Agent Command
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetInstanceAgentCommand1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetInstanceAgentCommand1(
    request: KargoService.KargoServiceGetInstanceAgentCommand1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1GetInstanceAgentCommandResponse,
    KargoService.KargoServiceGetInstanceAgentCommand1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}/command",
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
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "skipNamespace", value: request.skipNamespace, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetInstanceAgentCommandResponseSchema },
        errorFactory: KargoService.KargoServiceGetInstanceAgentCommand1Error,
      },
      options,
    );
  }

  /**
   * Get Kargo Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetKargoInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetKargoInstance(
    request: KargoService.KargoServiceGetKargoInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1GetKargoInstanceResponse, KargoService.KargoServiceGetKargoInstanceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo/instances/{name}"),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetKargoInstanceResponseSchema },
        errorFactory: KargoService.KargoServiceGetKargoInstanceError,
      },
      options,
    );
  }

  /**
   * Get Kargo Instance Agent
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetKargoInstanceAgentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetKargoInstanceAgent(
    request: KargoService.KargoServiceGetKargoInstanceAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1GetKargoInstanceAgentResponse,
    KargoService.KargoServiceGetKargoInstanceAgentError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}",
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
        success: { kind: "json", schema: akuityKargoV1GetKargoInstanceAgentResponseSchema },
        errorFactory: KargoService.KargoServiceGetKargoInstanceAgentError,
      },
      options,
    );
  }

  /**
   * Get Kargo Instance Agent Manifests
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link KargoService.KargoServiceGetKargoInstanceAgentManifestsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetKargoInstanceAgentManifests(
    request: KargoService.KargoServiceGetKargoInstanceAgentManifestsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, KargoService.KargoServiceGetKargoInstanceAgentManifestsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}/manifests",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "skipNamespace", value: request.skipNamespace, schema: s.optional(s.boolean()) },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: KargoService.KargoServiceGetKargoInstanceAgentManifestsError,
      },
      options,
    );
  }

  /**
   * Get Kargo Instance Agent Manifests
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link KargoService.KargoServiceGetKargoInstanceAgentManifests1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetKargoInstanceAgentManifests1(
    request: KargoService.KargoServiceGetKargoInstanceAgentManifests1Request,
    options?: RequestOptions,
  ): ApiPromise<string, KargoService.KargoServiceGetKargoInstanceAgentManifests1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}/manifests",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [{ name: "skipNamespace", value: request.skipNamespace, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: KargoService.KargoServiceGetKargoInstanceAgentManifests1Error,
      },
      options,
    );
  }

  /**
   * Get Kargo Instance Agent
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetKargoInstanceAgent1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetKargoInstanceAgent1(
    request: KargoService.KargoServiceGetKargoInstanceAgent1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1GetKargoInstanceAgentResponse,
    KargoService.KargoServiceGetKargoInstanceAgent1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}",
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
        success: { kind: "json", schema: akuityKargoV1GetKargoInstanceAgentResponseSchema },
        errorFactory: KargoService.KargoServiceGetKargoInstanceAgent1Error,
      },
      options,
    );
  }

  /**
   * Get Kargo Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetKargoInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetKargoInstance1(
    request: KargoService.KargoServiceGetKargoInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1GetKargoInstanceResponse, KargoService.KargoServiceGetKargoInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetKargoInstanceResponseSchema },
        errorFactory: KargoService.KargoServiceGetKargoInstance1Error,
      },
      options,
    );
  }

  /**
   * Get Promotion Events
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetPromotionEventsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetPromotionEvents(
    request: KargoService.KargoServiceGetPromotionEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1GetPromotionEventsResponse, KargoService.KargoServiceGetPromotionEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/promotions-events",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetPromotionEventsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetPromotionEventsResponseSchema },
        errorFactory: KargoService.KargoServiceGetPromotionEventsError,
      },
      options,
    );
  }

  /**
   * Get Promotion Events
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetPromotionEvents1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetPromotionEvents1(
    request: KargoService.KargoServiceGetPromotionEvents1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1GetPromotionEventsResponse, KargoService.KargoServiceGetPromotionEvents1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/promotions-events",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetPromotionEventsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetPromotionEventsResponseSchema },
        errorFactory: KargoService.KargoServiceGetPromotionEvents1Error,
      },
      options,
    );
  }

  /**
   * Get Promotion Events
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetPromotionEvents2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetPromotionEvents2(
    request: KargoService.KargoServiceGetPromotionEvents2Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1GetPromotionEventsResponse, KargoService.KargoServiceGetPromotionEvents2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/kargo/instances/promotions-events",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetPromotionEventsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetPromotionEventsResponseSchema },
        errorFactory: KargoService.KargoServiceGetPromotionEvents2Error,
      },
      options,
    );
  }

  /**
   * Get Promotion Stats
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetPromotionStatsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetPromotionStats(
    request: KargoService.KargoServiceGetPromotionStatsRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1GetPromotionStatsResponse, KargoService.KargoServiceGetPromotionStatsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo/instances/promotions-stats"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetPromotionStatsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetPromotionStatsResponseSchema },
        errorFactory: KargoService.KargoServiceGetPromotionStatsError,
      },
      options,
    );
  }

  /**
   * Get Promotion Stats
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetPromotionStats1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetPromotionStats1(
    request: KargoService.KargoServiceGetPromotionStats1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1GetPromotionStatsResponse, KargoService.KargoServiceGetPromotionStats1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/promotions-stats",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetPromotionStatsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetPromotionStatsResponseSchema },
        errorFactory: KargoService.KargoServiceGetPromotionStats1Error,
      },
      options,
    );
  }

  /**
   * Get Promotion Stats
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetPromotionStats2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetPromotionStats2(
    request: KargoService.KargoServiceGetPromotionStats2Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1GetPromotionStatsResponse, KargoService.KargoServiceGetPromotionStats2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/kargo/instances/promotions-stats",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetPromotionStatsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetPromotionStatsResponseSchema },
        errorFactory: KargoService.KargoServiceGetPromotionStats2Error,
      },
      options,
    );
  }

  /**
   * Get Stage Specific Stats
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetStageSpecificStatsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetStageSpecificStats(
    request: KargoService.KargoServiceGetStageSpecificStatsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1GetStageSpecificStatsResponse,
    KargoService.KargoServiceGetStageSpecificStatsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/stage-specific-stats",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetStageSpecificStatsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetStageSpecificStatsResponseSchema },
        errorFactory: KargoService.KargoServiceGetStageSpecificStatsError,
      },
      options,
    );
  }

  /**
   * Get Stage Specific Stats
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetStageSpecificStats1Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetStageSpecificStats1(
    request: KargoService.KargoServiceGetStageSpecificStats1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1GetStageSpecificStatsResponse,
    KargoService.KargoServiceGetStageSpecificStats1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/stage-specific-stats",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetStageSpecificStatsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetStageSpecificStatsResponseSchema },
        errorFactory: KargoService.KargoServiceGetStageSpecificStats1Error,
      },
      options,
    );
  }

  /**
   * Get Stage Specific Stats
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceGetStageSpecificStats2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceGetStageSpecificStats2(
    request: KargoService.KargoServiceGetStageSpecificStats2Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1GetStageSpecificStatsResponse,
    KargoService.KargoServiceGetStageSpecificStats2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/argocd/extensions/kubevision/orgs/{organization_id}/kargo/instances/stage-specific-stats",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1GetStageSpecificStatsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1GetStageSpecificStatsResponseSchema },
        errorFactory: KargoService.KargoServiceGetStageSpecificStats2Error,
      },
      options,
    );
  }

  /**
   * List Kargo Instance Agents
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceListKargoInstanceAgentsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceListKargoInstanceAgents(
    request: KargoService.KargoServiceListKargoInstanceAgentsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1ListKargoInstanceAgentsResponse,
    KargoService.KargoServiceListKargoInstanceAgentsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents",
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
        success: { kind: "json", schema: akuityKargoV1ListKargoInstanceAgentsResponseSchema },
        errorFactory: KargoService.KargoServiceListKargoInstanceAgentsError,
      },
      options,
    );
  }

  /**
   * List Kargo Instance Agents
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceListKargoInstanceAgents1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceListKargoInstanceAgents1(
    request: KargoService.KargoServiceListKargoInstanceAgents1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1ListKargoInstanceAgentsResponse,
    KargoService.KargoServiceListKargoInstanceAgents1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents",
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
        success: { kind: "json", schema: akuityKargoV1ListKargoInstanceAgentsResponseSchema },
        errorFactory: KargoService.KargoServiceListKargoInstanceAgents1Error,
      },
      options,
    );
  }

  /**
   * List Kargo Instances
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceListKargoInstancesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceListKargoInstances(
    request: KargoService.KargoServiceListKargoInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1ListKargoInstancesResponse, KargoService.KargoServiceListKargoInstancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo/instances"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "organization_id", value: request.organizationId, schema: s.string() }],
        query: [{ name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityKargoV1ListKargoInstancesResponseSchema },
        errorFactory: KargoService.KargoServiceListKargoInstancesError,
      },
      options,
    );
  }

  /**
   * List Kargo Instances
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceListKargoInstances1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceListKargoInstances1(
    request: KargoService.KargoServiceListKargoInstances1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1ListKargoInstancesResponse, KargoService.KargoServiceListKargoInstances1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances",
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
        success: { kind: "json", schema: akuityKargoV1ListKargoInstancesResponseSchema },
        errorFactory: KargoService.KargoServiceListKargoInstances1Error,
      },
      options,
    );
  }

  /**
   * Patch Kargo Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServicePatchKargoInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServicePatchKargoInstance(
    request: KargoService.KargoServicePatchKargoInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1PatchKargoInstanceResponse, KargoService.KargoServicePatchKargoInstanceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo/instances/{id}"),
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
        success: { kind: "json", schema: akuityKargoV1PatchKargoInstanceResponseSchema },
        errorFactory: KargoService.KargoServicePatchKargoInstanceError,
      },
      options,
    );
  }

  /**
   * Patch Kargo Instance
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServicePatchKargoInstance1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServicePatchKargoInstance1(
    request: KargoService.KargoServicePatchKargoInstance1Request,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1PatchKargoInstanceResponse, KargoService.KargoServicePatchKargoInstance1Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}",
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
        success: { kind: "json", schema: akuityKargoV1PatchKargoInstanceResponseSchema },
        errorFactory: KargoService.KargoServicePatchKargoInstance1Error,
      },
      options,
    );
  }

  /**
   * Regenerate Manifests
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceRegenerateManifestsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceRegenerateManifests(
    request: KargoService.KargoServiceRegenerateManifestsRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1RegenerateManifestsResponse, KargoService.KargoServiceRegenerateManifestsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/regenerate-manifests",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1RegenerateManifestsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1RegenerateManifestsResponseSchema },
        errorFactory: KargoService.KargoServiceRegenerateManifestsError,
      },
      options,
    );
  }

  /**
   * Regenerate Manifests
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceRegenerateManifests1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceRegenerateManifests1(
    request: KargoService.KargoServiceRegenerateManifests1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1RegenerateManifestsResponse,
    KargoService.KargoServiceRegenerateManifests1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/regenerate-manifests",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityKargoV1RegenerateManifestsRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityKargoV1RegenerateManifestsResponseSchema },
        errorFactory: KargoService.KargoServiceRegenerateManifests1Error,
      },
      options,
    );
  }

  /**
   * Rotate Instance Agent Credentials
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceRotateInstanceAgentCredentialsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceRotateInstanceAgentCredentials(
    request: KargoService.KargoServiceRotateInstanceAgentCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1RotateInstanceAgentCredentialsResponse,
    KargoService.KargoServiceRotateInstanceAgentCredentialsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/rotate-credentials",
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
          schema: akuityKargoV1RotateInstanceAgentCredentialsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityKargoV1RotateInstanceAgentCredentialsResponseSchema },
        errorFactory: KargoService.KargoServiceRotateInstanceAgentCredentialsError,
      },
      options,
    );
  }

  /**
   * Rotate Instance Agent Credentials
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceRotateInstanceAgentCredentials1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceRotateInstanceAgentCredentials1(
    request: KargoService.KargoServiceRotateInstanceAgentCredentials1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1RotateInstanceAgentCredentialsResponse,
    KargoService.KargoServiceRotateInstanceAgentCredentials1Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/rotate-credentials",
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
          schema: akuityKargoV1RotateInstanceAgentCredentialsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityKargoV1RotateInstanceAgentCredentialsResponseSchema },
        errorFactory: KargoService.KargoServiceRotateInstanceAgentCredentials1Error,
      },
      options,
    );
  }

  /**
   * Set Agent Maintenance Mode
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceSetAgentMaintenanceModeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceSetAgentMaintenanceMode(
    request: KargoService.KargoServiceSetAgentMaintenanceModeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceSetAgentMaintenanceModeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/set-maintenance-mode",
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
          schema: akuityKargoV1SetAgentMaintenanceModeRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: KargoService.KargoServiceSetAgentMaintenanceModeError,
      },
      options,
    );
  }

  /**
   * Set Agent Maintenance Mode
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceSetAgentMaintenanceMode1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceSetAgentMaintenanceMode1(
    request: KargoService.KargoServiceSetAgentMaintenanceMode1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceSetAgentMaintenanceMode1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/set-maintenance-mode",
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
          schema: akuityKargoV1SetAgentMaintenanceModeRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: KargoService.KargoServiceSetAgentMaintenanceMode1Error,
      },
      options,
    );
  }

  /**
   * Update Instance Agent Version
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceUpdateInstanceAgentVersionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceUpdateInstanceAgentVersion(
    request: KargoService.KargoServiceUpdateInstanceAgentVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceUpdateInstanceAgentVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/version",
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
          schema: akuityKargoV1UpdateInstanceAgentVersionRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: KargoService.KargoServiceUpdateInstanceAgentVersionError,
      },
      options,
    );
  }

  /**
   * Update Instance Agent Version
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceUpdateInstanceAgentVersion1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceUpdateInstanceAgentVersion1(
    request: KargoService.KargoServiceUpdateInstanceAgentVersion1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceUpdateInstanceAgentVersion1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/version",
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
          schema: akuityKargoV1UpdateInstanceAgentVersionRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: KargoService.KargoServiceUpdateInstanceAgentVersion1Error,
      },
      options,
    );
  }

  /**
   * Update Kargo Instance Agent
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceUpdateKargoInstanceAgentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceUpdateKargoInstanceAgent(
    request: KargoService.KargoServiceUpdateKargoInstanceAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1UpdateKargoInstanceAgentResponse,
    KargoService.KargoServiceUpdateKargoInstanceAgentError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents/{id}",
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
          schema: akuityKargoV1UpdateKargoInstanceAgentRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityKargoV1UpdateKargoInstanceAgentResponseSchema },
        errorFactory: KargoService.KargoServiceUpdateKargoInstanceAgentError,
      },
      options,
    );
  }

  /**
   * Update Kargo Instance Agent
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceUpdateKargoInstanceAgent1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceUpdateKargoInstanceAgent1(
    request: KargoService.KargoServiceUpdateKargoInstanceAgent1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1UpdateKargoInstanceAgentResponse,
    KargoService.KargoServiceUpdateKargoInstanceAgent1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents/{id}",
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
          schema: akuityKargoV1UpdateKargoInstanceAgentRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityKargoV1UpdateKargoInstanceAgentResponseSchema },
        errorFactory: KargoService.KargoServiceUpdateKargoInstanceAgent1Error,
      },
      options,
    );
  }

  /**
   * Update Kargo Instance Agents
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceUpdateKargoInstanceAgentsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceUpdateKargoInstanceAgents(
    request: KargoService.KargoServiceUpdateKargoInstanceAgentsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceUpdateKargoInstanceAgentsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/kargo/instances/{instance_id}/agents",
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
          schema: akuityKargoV1UpdateKargoInstanceAgentsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: KargoService.KargoServiceUpdateKargoInstanceAgentsError,
      },
      options,
    );
  }

  /**
   * Update Kargo Instance Agents
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceUpdateKargoInstanceAgents1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceUpdateKargoInstanceAgents1(
    request: KargoService.KargoServiceUpdateKargoInstanceAgents1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KargoService.KargoServiceUpdateKargoInstanceAgents1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents",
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
          schema: akuityKargoV1UpdateKargoInstanceAgentsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: KargoService.KargoServiceUpdateKargoInstanceAgents1Error,
      },
      options,
    );
  }

  /**
   * Update Kargo Instance Workspace
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceUpdateKargoInstanceWorkspaceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceUpdateKargoInstanceWorkspace(
    request: KargoService.KargoServiceUpdateKargoInstanceWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1UpdateKargoInstanceWorkspaceResponse,
    KargoService.KargoServiceUpdateKargoInstanceWorkspaceError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v1/orgs/{organization_id}/kargo/instances/{id}/transfer"),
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
          schema: akuityKargoV1UpdateKargoInstanceWorkspaceRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityKargoV1UpdateKargoInstanceWorkspaceResponseSchema },
        errorFactory: KargoService.KargoServiceUpdateKargoInstanceWorkspaceError,
      },
      options,
    );
  }

  /**
   * Update Kargo Instance Workspace
   *
   * @returns OK
   *
   * @throws {@link KargoService.KargoServiceUpdateKargoInstanceWorkspace1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceUpdateKargoInstanceWorkspace1(
    request: KargoService.KargoServiceUpdateKargoInstanceWorkspace1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1UpdateKargoInstanceWorkspaceResponse,
    KargoService.KargoServiceUpdateKargoInstanceWorkspace1Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/v1/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{id}/transfer",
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
          schema: akuityKargoV1UpdateKargoInstanceWorkspaceRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityKargoV1UpdateKargoInstanceWorkspaceResponseSchema },
        errorFactory: KargoService.KargoServiceUpdateKargoInstanceWorkspace1Error,
      },
      options,
    );
  }

  /**
   * Watch Kargo Instance Agents
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link KargoService.KargoServiceWatchKargoInstanceAgentsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceWatchKargoInstanceAgents(
    request: KargoService.KargoServiceWatchKargoInstanceAgentsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1WatchKargoInstanceAgentsResponse,
    KargoService.KargoServiceWatchKargoInstanceAgentsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/kargo/instances/{instance_id}/agents",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "agentId", value: request.agentId, schema: s.optional(s.string()) },
          { name: "minAgentName", value: request.minAgentName, schema: s.optional(s.string()) },
          { name: "maxAgentName", value: request.maxAgentName, schema: s.optional(s.string()) },
          { name: "workspaceId", value: request.workspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityKargoV1WatchKargoInstanceAgentsResponseSchema },
        errorFactory: KargoService.KargoServiceWatchKargoInstanceAgentsError,
      },
      options,
    );
  }

  /**
   * Watch Kargo Instance Agents
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link KargoService.KargoServiceWatchKargoInstanceAgents1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceWatchKargoInstanceAgents1(
    request: KargoService.KargoServiceWatchKargoInstanceAgents1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1WatchKargoInstanceAgentsResponse,
    KargoService.KargoServiceWatchKargoInstanceAgents1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances/{instance_id}/agents",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "organization_id", value: request.organizationId, schema: s.string() },
          { name: "workspace_id", value: request.workspaceId, schema: s.string() },
          { name: "instance_id", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "agentId", value: request.agentId, schema: s.optional(s.string()) },
          { name: "minAgentName", value: request.minAgentName, schema: s.optional(s.string()) },
          { name: "maxAgentName", value: request.maxAgentName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityKargoV1WatchKargoInstanceAgentsResponseSchema },
        errorFactory: KargoService.KargoServiceWatchKargoInstanceAgents1Error,
      },
      options,
    );
  }

  /**
   * Watch Kargo Instances
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link KargoService.KargoServiceWatchKargoInstancesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceWatchKargoInstances(
    request: KargoService.KargoServiceWatchKargoInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityKargoV1WatchKargoInstancesResponse, KargoService.KargoServiceWatchKargoInstancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/stream/orgs/{organization_id}/kargo/instances"),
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
        success: { kind: "json", schema: akuityKargoV1WatchKargoInstancesResponseSchema },
        errorFactory: KargoService.KargoServiceWatchKargoInstancesError,
      },
      options,
    );
  }

  /**
   * Watch Kargo Instances
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link KargoService.KargoServiceWatchKargoInstances1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  kargoServiceWatchKargoInstances1(
    request: KargoService.KargoServiceWatchKargoInstances1Request,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityKargoV1WatchKargoInstancesResponse,
    KargoService.KargoServiceWatchKargoInstances1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/stream/orgs/{organization_id}/workspaces/{workspace_id}/kargo/instances",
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
        success: { kind: "json", schema: akuityKargoV1WatchKargoInstancesResponseSchema },
        errorFactory: KargoService.KargoServiceWatchKargoInstances1Error,
      },
      options,
    );
  }
}

export namespace KargoService {
  export type KargoServiceApplyKargoInstanceRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityKargoV1ApplyKargoInstanceRequest;
  };

  export class KargoServiceApplyKargoInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceApplyKargoInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceCreateKargoInstanceRequest = {
    organizationId: string;
    body: AkuityKargoV1CreateKargoInstanceRequest;
  };

  export class KargoServiceCreateKargoInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceCreateKargoInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceCreateKargoInstanceAgentRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityKargoV1CreateKargoInstanceAgentRequest;
  };

  export class KargoServiceCreateKargoInstanceAgentError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceCreateKargoInstanceAgentError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceCreateKargoInstanceAgent1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityKargoV1CreateKargoInstanceAgentRequest;
  };

  export class KargoServiceCreateKargoInstanceAgent1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceCreateKargoInstanceAgent1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceCreateKargoInstance1Request = {
    organizationId: string;
    workspaceId: string;
    body: AkuityKargoV1CreateKargoInstanceRequest;
  };

  export class KargoServiceCreateKargoInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceCreateKargoInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceDeleteInstanceRequest = {
    organizationId: string;
    id: string;
    workspaceId?: string;
  };

  export class KargoServiceDeleteInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceDeleteInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceDeleteInstanceAgentRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
  };

  export class KargoServiceDeleteInstanceAgentError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceDeleteInstanceAgentError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceDeleteInstanceAgent1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
  };

  export class KargoServiceDeleteInstanceAgent1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceDeleteInstanceAgent1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceDeleteInstance1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class KargoServiceDeleteInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceDeleteInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceExportKargoInstanceRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class KargoServiceExportKargoInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceExportKargoInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetInstanceAgentCommandRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    locationOrigin?: string;
    type?: string;
    skipNamespace?: boolean;
    workspaceId?: string;
  };

  export class KargoServiceGetInstanceAgentCommandError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetInstanceAgentCommandError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetInstanceAgentCommand1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    locationOrigin?: string;
    type?: string;
    skipNamespace?: boolean;
  };

  export class KargoServiceGetInstanceAgentCommand1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetInstanceAgentCommand1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetKargoInstanceRequest = {
    organizationId: string;
    name: string;
    workspaceId?: string;
  };

  export class KargoServiceGetKargoInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetKargoInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetKargoInstanceAgentRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    workspaceId?: string;
  };

  export class KargoServiceGetKargoInstanceAgentError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetKargoInstanceAgentError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetKargoInstanceAgentManifestsRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    skipNamespace?: boolean;
    workspaceId?: string;
  };

  export class KargoServiceGetKargoInstanceAgentManifestsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetKargoInstanceAgentManifestsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetKargoInstanceAgentManifests1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    skipNamespace?: boolean;
  };

  export class KargoServiceGetKargoInstanceAgentManifests1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetKargoInstanceAgentManifests1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetKargoInstanceAgent1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
  };

  export class KargoServiceGetKargoInstanceAgent1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetKargoInstanceAgent1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetKargoInstance1Request = {
    organizationId: string;
    workspaceId: string;
    name: string;
  };

  export class KargoServiceGetKargoInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetKargoInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetPromotionEventsRequest = {
    organizationId: string;
    body: AkuityKargoV1GetPromotionEventsRequest;
  };

  export class KargoServiceGetPromotionEventsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetPromotionEventsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetPromotionEvents1Request = {
    organizationId: string;
    workspaceId: string;
    body: AkuityKargoV1GetPromotionEventsRequest;
  };

  export class KargoServiceGetPromotionEvents1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetPromotionEvents1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetPromotionEvents2Request = {
    organizationId: string;
    body: AkuityKargoV1GetPromotionEventsRequest;
  };

  export class KargoServiceGetPromotionEvents2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetPromotionEvents2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetPromotionStatsRequest = {
    organizationId: string;
    body: AkuityKargoV1GetPromotionStatsRequest;
  };

  export class KargoServiceGetPromotionStatsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetPromotionStatsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetPromotionStats1Request = {
    organizationId: string;
    workspaceId: string;
    body: AkuityKargoV1GetPromotionStatsRequest;
  };

  export class KargoServiceGetPromotionStats1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetPromotionStats1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetPromotionStats2Request = {
    organizationId: string;
    body: AkuityKargoV1GetPromotionStatsRequest;
  };

  export class KargoServiceGetPromotionStats2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetPromotionStats2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetStageSpecificStatsRequest = {
    organizationId: string;
    body: AkuityKargoV1GetStageSpecificStatsRequest;
  };

  export class KargoServiceGetStageSpecificStatsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetStageSpecificStatsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetStageSpecificStats1Request = {
    organizationId: string;
    workspaceId: string;
    body: AkuityKargoV1GetStageSpecificStatsRequest;
  };

  export class KargoServiceGetStageSpecificStats1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetStageSpecificStats1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceGetStageSpecificStats2Request = {
    organizationId: string;
    body: AkuityKargoV1GetStageSpecificStatsRequest;
  };

  export class KargoServiceGetStageSpecificStats2Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceGetStageSpecificStats2Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceListKargoInstanceAgentsRequest = {
    organizationId: string;
    instanceId: string;
    workspaceId?: string;
  };

  export class KargoServiceListKargoInstanceAgentsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceListKargoInstanceAgentsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceListKargoInstanceAgents1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
  };

  export class KargoServiceListKargoInstanceAgents1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceListKargoInstanceAgents1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceListKargoInstancesRequest = {
    organizationId: string;
    workspaceId?: string;
  };

  export class KargoServiceListKargoInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceListKargoInstancesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceListKargoInstances1Request = {
    organizationId: string;
    workspaceId: string;
  };

  export class KargoServiceListKargoInstances1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceListKargoInstances1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServicePatchKargoInstanceRequest = {
    organizationId: string;
    id: string;
    body: Record<string, unknown>;
  };

  export class KargoServicePatchKargoInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServicePatchKargoInstanceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServicePatchKargoInstance1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: Record<string, unknown>;
  };

  export class KargoServicePatchKargoInstance1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServicePatchKargoInstance1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceRegenerateManifestsRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityKargoV1RegenerateManifestsRequest;
  };

  export class KargoServiceRegenerateManifestsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceRegenerateManifestsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceRegenerateManifests1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityKargoV1RegenerateManifestsRequest;
  };

  export class KargoServiceRegenerateManifests1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceRegenerateManifests1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceRotateInstanceAgentCredentialsRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityKargoV1RotateInstanceAgentCredentialsRequest;
  };

  export class KargoServiceRotateInstanceAgentCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceRotateInstanceAgentCredentialsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceRotateInstanceAgentCredentials1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityKargoV1RotateInstanceAgentCredentialsRequest;
  };

  export class KargoServiceRotateInstanceAgentCredentials1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceRotateInstanceAgentCredentials1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceSetAgentMaintenanceModeRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityKargoV1SetAgentMaintenanceModeRequest;
  };

  export class KargoServiceSetAgentMaintenanceModeError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceSetAgentMaintenanceModeError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceSetAgentMaintenanceMode1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityKargoV1SetAgentMaintenanceModeRequest;
  };

  export class KargoServiceSetAgentMaintenanceMode1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceSetAgentMaintenanceMode1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceUpdateInstanceAgentVersionRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityKargoV1UpdateInstanceAgentVersionRequest;
  };

  export class KargoServiceUpdateInstanceAgentVersionError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceUpdateInstanceAgentVersionError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceUpdateInstanceAgentVersion1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityKargoV1UpdateInstanceAgentVersionRequest;
  };

  export class KargoServiceUpdateInstanceAgentVersion1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceUpdateInstanceAgentVersion1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceUpdateKargoInstanceAgentRequest = {
    organizationId: string;
    instanceId: string;
    id: string;
    body: AkuityKargoV1UpdateKargoInstanceAgentRequest;
  };

  export class KargoServiceUpdateKargoInstanceAgentError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceUpdateKargoInstanceAgentError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceUpdateKargoInstanceAgent1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    id: string;
    body: AkuityKargoV1UpdateKargoInstanceAgentRequest;
  };

  export class KargoServiceUpdateKargoInstanceAgent1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceUpdateKargoInstanceAgent1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceUpdateKargoInstanceAgentsRequest = {
    organizationId: string;
    instanceId: string;
    body: AkuityKargoV1UpdateKargoInstanceAgentsRequest;
  };

  export class KargoServiceUpdateKargoInstanceAgentsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceUpdateKargoInstanceAgentsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceUpdateKargoInstanceAgents1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    body: AkuityKargoV1UpdateKargoInstanceAgentsRequest;
  };

  export class KargoServiceUpdateKargoInstanceAgents1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceUpdateKargoInstanceAgents1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceUpdateKargoInstanceWorkspaceRequest = {
    organizationId: string;
    id: string;
    body: AkuityKargoV1UpdateKargoInstanceWorkspaceRequest;
  };

  export class KargoServiceUpdateKargoInstanceWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceUpdateKargoInstanceWorkspaceError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceUpdateKargoInstanceWorkspace1Request = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityKargoV1UpdateKargoInstanceWorkspaceRequest;
  };

  export class KargoServiceUpdateKargoInstanceWorkspace1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceUpdateKargoInstanceWorkspace1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceWatchKargoInstanceAgentsRequest = {
    organizationId: string;
    instanceId: string;
    agentId?: string;
    minAgentName?: string;
    maxAgentName?: string;
    workspaceId?: string;
  };

  export class KargoServiceWatchKargoInstanceAgentsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceWatchKargoInstanceAgentsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceWatchKargoInstanceAgents1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId: string;
    agentId?: string;
    minAgentName?: string;
    maxAgentName?: string;
  };

  export class KargoServiceWatchKargoInstanceAgents1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceWatchKargoInstanceAgents1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceWatchKargoInstancesRequest = {
    organizationId: string;
    instanceId?: string;
    workspaceId?: string;
  };

  export class KargoServiceWatchKargoInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceWatchKargoInstancesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type KargoServiceWatchKargoInstances1Request = {
    organizationId: string;
    workspaceId: string;
    instanceId?: string;
  };

  export class KargoServiceWatchKargoInstances1Error extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<KargoServiceWatchKargoInstances1Error> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }
}
