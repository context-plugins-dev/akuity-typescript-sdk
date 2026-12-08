import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  akuityExtensionV1GetExtensionSettingsResponseSchema,
  type AkuityExtensionV1GetExtensionSettingsResponse,
} from "../models/akuity-extension-v1-get-extension-settings-response.js";
import {
  akuityExtensionV1GetSyncOperationsEventsForApplicationRequestSchema,
  type AkuityExtensionV1GetSyncOperationsEventsForApplicationRequest,
} from "../models/akuity-extension-v1-get-sync-operations-events-for-application-request.js";
import {
  akuityExtensionV1GetSyncOperationsEventsForApplicationResponseSchema,
  type AkuityExtensionV1GetSyncOperationsEventsForApplicationResponse,
} from "../models/akuity-extension-v1-get-sync-operations-events-for-application-response.js";
import {
  akuityExtensionV1GetSyncOperationsStatsForApplicationRequestSchema,
  type AkuityExtensionV1GetSyncOperationsStatsForApplicationRequest,
} from "../models/akuity-extension-v1-get-sync-operations-stats-for-application-request.js";
import {
  akuityExtensionV1GetSyncOperationsStatsForApplicationResponseSchema,
  type AkuityExtensionV1GetSyncOperationsStatsForApplicationResponse,
} from "../models/akuity-extension-v1-get-sync-operations-stats-for-application-response.js";
import {
  akuityExtensionV1ListAuditRecordForApplicationRequestSchema,
  type AkuityExtensionV1ListAuditRecordForApplicationRequest,
} from "../models/akuity-extension-v1-list-audit-record-for-application-request.js";
import {
  akuityExtensionV1ListAuditRecordForApplicationResponseSchema,
  type AkuityExtensionV1ListAuditRecordForApplicationResponse,
} from "../models/akuity-extension-v1-list-audit-record-for-application-response.js";
import {
  akuityExtensionV1ListAuditRecordForKargoProjectsRequestSchema,
  type AkuityExtensionV1ListAuditRecordForKargoProjectsRequest,
} from "../models/akuity-extension-v1-list-audit-record-for-kargo-projects-request.js";
import {
  akuityExtensionV1ListAuditRecordForKargoProjectsResponseSchema,
  type AkuityExtensionV1ListAuditRecordForKargoProjectsResponse,
} from "../models/akuity-extension-v1-list-audit-record-for-kargo-projects-response.js";
import { googleRpcStatusSchema, type GoogleRpcStatus } from "../models/google-rpc-status.js";
import type { Servers } from "../servers.js";

export class ExtensionService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Extension Settings
   *
   * @returns OK
   *
   * @throws {@link ExtensionService.ExtensionServiceGetExtensionSettingsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  extensionServiceGetExtensionSettings(
    options?: RequestOptions,
  ): ApiPromise<
    AkuityExtensionV1GetExtensionSettingsResponse,
    ExtensionService.ExtensionServiceGetExtensionSettingsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ext-api/v1/kargo/extensions/settings"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityExtensionV1GetExtensionSettingsResponseSchema },
        errorFactory: ExtensionService.ExtensionServiceGetExtensionSettingsError,
      },
      options,
    );
  }

  /**
   * Get Kargo Analysis Logs
   *
   * @returns OK (server-streaming; grpc-gateway emits a newline-delimited JSON stream of
   * result/error envelopes)
   *
   * @throws {@link ExtensionService.ExtensionServiceGetKargoAnalysisLogsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  extensionServiceGetKargoAnalysisLogs(
    request: ExtensionService.ExtensionServiceGetKargoAnalysisLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ExtensionService.ExtensionServiceGetKargoAnalysisLogsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ext-api/v1/kargo/extensions/logs/{project_name}/{analysis_run}/{shard}/{job_namespace}/{job_name}/{container_name}",
        ),
        auth: this.#auth.basicAuth,
        pathParams: [
          { name: "project_name", value: request.projectName, schema: s.string() },
          { name: "analysis_run", value: request.analysisRun, schema: s.string() },
          { name: "shard", value: request.shard, schema: s.string() },
          { name: "job_namespace", value: request.jobNamespace, schema: s.string() },
          { name: "job_name", value: request.jobName, schema: s.string() },
          { name: "container_name", value: request.containerName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ExtensionService.ExtensionServiceGetKargoAnalysisLogsError,
      },
      options,
    );
  }

  /**
   * Get Sync Operations Events For Application
   *
   * @returns OK
   *
   * @throws {@link ExtensionService.ExtensionServiceGetSyncOperationsEventsForApplicationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  extensionServiceGetSyncOperationsEventsForApplication(
    request: ExtensionService.ExtensionServiceGetSyncOperationsEventsForApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityExtensionV1GetSyncOperationsEventsForApplicationResponse,
    ExtensionService.ExtensionServiceGetSyncOperationsEventsForApplicationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ext-api/v1/argocd/extensions/sync-operations-events"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityExtensionV1GetSyncOperationsEventsForApplicationRequestSchema,
        },
      },
      {
        success: {
          kind: "json",
          schema: akuityExtensionV1GetSyncOperationsEventsForApplicationResponseSchema,
        },
        errorFactory: ExtensionService.ExtensionServiceGetSyncOperationsEventsForApplicationError,
      },
      options,
    );
  }

  /**
   * Get Sync Operations Stats For Application
   *
   * @returns OK
   *
   * @throws {@link ExtensionService.ExtensionServiceGetSyncOperationsStatsForApplicationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  extensionServiceGetSyncOperationsStatsForApplication(
    request: ExtensionService.ExtensionServiceGetSyncOperationsStatsForApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityExtensionV1GetSyncOperationsStatsForApplicationResponse,
    ExtensionService.ExtensionServiceGetSyncOperationsStatsForApplicationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ext-api/v1/argocd/extensions/sync-operations-stats"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityExtensionV1GetSyncOperationsStatsForApplicationRequestSchema,
        },
      },
      {
        success: {
          kind: "json",
          schema: akuityExtensionV1GetSyncOperationsStatsForApplicationResponseSchema,
        },
        errorFactory: ExtensionService.ExtensionServiceGetSyncOperationsStatsForApplicationError,
      },
      options,
    );
  }

  /**
   * List Audit Record For Application
   *
   * @returns OK
   *
   * @throws {@link ExtensionService.ExtensionServiceListAuditRecordForApplicationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  extensionServiceListAuditRecordForApplication(
    request: ExtensionService.ExtensionServiceListAuditRecordForApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityExtensionV1ListAuditRecordForApplicationResponse,
    ExtensionService.ExtensionServiceListAuditRecordForApplicationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ext-api/v1/argocd/extensions/audit-records"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityExtensionV1ListAuditRecordForApplicationRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityExtensionV1ListAuditRecordForApplicationResponseSchema },
        errorFactory: ExtensionService.ExtensionServiceListAuditRecordForApplicationError,
      },
      options,
    );
  }

  /**
   * List Audit Record For Kargo Projects
   *
   * @returns OK
   *
   * @throws {@link ExtensionService.ExtensionServiceListAuditRecordForKargoProjectsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  extensionServiceListAuditRecordForKargoProjects(
    request: ExtensionService.ExtensionServiceListAuditRecordForKargoProjectsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityExtensionV1ListAuditRecordForKargoProjectsResponse,
    ExtensionService.ExtensionServiceListAuditRecordForKargoProjectsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ext-api/v1/kargo/extensions/audit-records"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityExtensionV1ListAuditRecordForKargoProjectsRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityExtensionV1ListAuditRecordForKargoProjectsResponseSchema },
        errorFactory: ExtensionService.ExtensionServiceListAuditRecordForKargoProjectsError,
      },
      options,
    );
  }
}

export namespace ExtensionService {
  export class ExtensionServiceGetExtensionSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExtensionServiceGetExtensionSettingsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ExtensionServiceGetKargoAnalysisLogsRequest = {
    projectName: string;
    analysisRun: string;
    shard: string;
    jobNamespace: string;
    jobName: string;
    containerName: string;
  };

  export class ExtensionServiceGetKargoAnalysisLogsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExtensionServiceGetKargoAnalysisLogsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ExtensionServiceGetSyncOperationsEventsForApplicationRequest = {
    body: AkuityExtensionV1GetSyncOperationsEventsForApplicationRequest;
  };

  export class ExtensionServiceGetSyncOperationsEventsForApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExtensionServiceGetSyncOperationsEventsForApplicationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ExtensionServiceGetSyncOperationsStatsForApplicationRequest = {
    body: AkuityExtensionV1GetSyncOperationsStatsForApplicationRequest;
  };

  export class ExtensionServiceGetSyncOperationsStatsForApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExtensionServiceGetSyncOperationsStatsForApplicationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ExtensionServiceListAuditRecordForApplicationRequest = {
    body: AkuityExtensionV1ListAuditRecordForApplicationRequest;
  };

  export class ExtensionServiceListAuditRecordForApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExtensionServiceListAuditRecordForApplicationError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ExtensionServiceListAuditRecordForKargoProjectsRequest = {
    body: AkuityExtensionV1ListAuditRecordForKargoProjectsRequest;
  };

  export class ExtensionServiceListAuditRecordForKargoProjectsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExtensionServiceListAuditRecordForKargoProjectsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }
}
