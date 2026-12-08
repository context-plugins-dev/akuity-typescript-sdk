import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  akuityApikeyV1GetApiKeyResponseSchema,
  type AkuityApikeyV1GetApiKeyResponse,
} from "../models/akuity-apikey-v1-get-api-key-response.js";
import {
  akuityApikeyV1GetWorkspaceApiKeyResponseSchema,
  type AkuityApikeyV1GetWorkspaceApiKeyResponse,
} from "../models/akuity-apikey-v1-get-workspace-api-key-response.js";
import {
  akuityApikeyV1RegenerateApiKeySecretRequestSchema,
  type AkuityApikeyV1RegenerateApiKeySecretRequest,
} from "../models/akuity-apikey-v1-regenerate-api-key-secret-request.js";
import {
  akuityApikeyV1RegenerateApiKeySecretResponseSchema,
  type AkuityApikeyV1RegenerateApiKeySecretResponse,
} from "../models/akuity-apikey-v1-regenerate-api-key-secret-response.js";
import {
  akuityApikeyV1RegenerateWorkspaceApiKeySecretRequestSchema,
  type AkuityApikeyV1RegenerateWorkspaceApiKeySecretRequest,
} from "../models/akuity-apikey-v1-regenerate-workspace-api-key-secret-request.js";
import {
  akuityApikeyV1RegenerateWorkspaceApiKeySecretResponseSchema,
  type AkuityApikeyV1RegenerateWorkspaceApiKeySecretResponse,
} from "../models/akuity-apikey-v1-regenerate-workspace-api-key-secret-response.js";
import { googleRpcStatusSchema, type GoogleRpcStatus } from "../models/google-rpc-status.js";
import type { Servers } from "../servers.js";

export class ApiKeyService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete APIKey
   *
   * @returns OK
   *
   * @throws {@link ApiKeyService.ApiKeyServiceDeleteApiKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  apiKeyServiceDeleteApiKey(
    request: ApiKeyService.ApiKeyServiceDeleteApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiKeyService.ApiKeyServiceDeleteApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/apikeys/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiKeyService.ApiKeyServiceDeleteApiKeyError,
      },
      options,
    );
  }

  /**
   * Delete Workspace APIKey
   *
   * @returns OK
   *
   * @throws {@link ApiKeyService.ApiKeyServiceDeleteWorkspaceApiKeyError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  apiKeyServiceDeleteWorkspaceApiKey(
    request: ApiKeyService.ApiKeyServiceDeleteWorkspaceApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiKeyService.ApiKeyServiceDeleteWorkspaceApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/workspaces/{workspace_id}/apikeys/{id}",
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
        errorFactory: ApiKeyService.ApiKeyServiceDeleteWorkspaceApiKeyError,
      },
      options,
    );
  }

  /**
   * Get APIKey
   *
   * @returns OK
   *
   * @throws {@link ApiKeyService.ApiKeyServiceGetApiKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  apiKeyServiceGetApiKey(
    request: ApiKeyService.ApiKeyServiceGetApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityApikeyV1GetApiKeyResponse, ApiKeyService.ApiKeyServiceGetApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/apikeys/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityApikeyV1GetApiKeyResponseSchema },
        errorFactory: ApiKeyService.ApiKeyServiceGetApiKeyError,
      },
      options,
    );
  }

  /**
   * Get Workspace APIKey
   *
   * @returns OK
   *
   * @throws {@link ApiKeyService.ApiKeyServiceGetWorkspaceApiKeyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  apiKeyServiceGetWorkspaceApiKey(
    request: ApiKeyService.ApiKeyServiceGetWorkspaceApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityApikeyV1GetWorkspaceApiKeyResponse,
    ApiKeyService.ApiKeyServiceGetWorkspaceApiKeyError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/workspaces/{workspace_id}/apikeys/{id}",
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
        success: { kind: "json", schema: akuityApikeyV1GetWorkspaceApiKeyResponseSchema },
        errorFactory: ApiKeyService.ApiKeyServiceGetWorkspaceApiKeyError,
      },
      options,
    );
  }

  /**
   * Regenerate APIKey Secret
   *
   * @returns OK
   *
   * @throws {@link ApiKeyService.ApiKeyServiceRegenerateApiKeySecretError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  apiKeyServiceRegenerateApiKeySecret(
    request: ApiKeyService.ApiKeyServiceRegenerateApiKeySecretRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityApikeyV1RegenerateApiKeySecretResponse,
    ApiKeyService.ApiKeyServiceRegenerateApiKeySecretError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/apikeys/{id}/regenerate"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: akuityApikeyV1RegenerateApiKeySecretRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityApikeyV1RegenerateApiKeySecretResponseSchema },
        errorFactory: ApiKeyService.ApiKeyServiceRegenerateApiKeySecretError,
      },
      options,
    );
  }

  /**
   * Regenerate Workspace APIKey Secret
   *
   * @returns OK
   *
   * @throws {@link ApiKeyService.ApiKeyServiceRegenerateWorkspaceApiKeySecretError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  apiKeyServiceRegenerateWorkspaceApiKeySecret(
    request: ApiKeyService.ApiKeyServiceRegenerateWorkspaceApiKeySecretRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityApikeyV1RegenerateWorkspaceApiKeySecretResponse,
    ApiKeyService.ApiKeyServiceRegenerateWorkspaceApiKeySecretError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v1/organizations/{organization_id}/workspaces/{workspace_id}/apikeys/{id}/regenerate",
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
          schema: akuityApikeyV1RegenerateWorkspaceApiKeySecretRequestSchema,
        },
      },
      {
        success: { kind: "json", schema: akuityApikeyV1RegenerateWorkspaceApiKeySecretResponseSchema },
        errorFactory: ApiKeyService.ApiKeyServiceRegenerateWorkspaceApiKeySecretError,
      },
      options,
    );
  }
}

export namespace ApiKeyService {
  export type ApiKeyServiceDeleteApiKeyRequest = {
    id: string;
  };

  export class ApiKeyServiceDeleteApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApiKeyServiceDeleteApiKeyError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ApiKeyServiceDeleteWorkspaceApiKeyRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ApiKeyServiceDeleteWorkspaceApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApiKeyServiceDeleteWorkspaceApiKeyError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ApiKeyServiceGetApiKeyRequest = {
    id: string;
  };

  export class ApiKeyServiceGetApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApiKeyServiceGetApiKeyError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ApiKeyServiceGetWorkspaceApiKeyRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
  };

  export class ApiKeyServiceGetWorkspaceApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApiKeyServiceGetWorkspaceApiKeyError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ApiKeyServiceRegenerateApiKeySecretRequest = {
    id: string;
    body: AkuityApikeyV1RegenerateApiKeySecretRequest;
  };

  export class ApiKeyServiceRegenerateApiKeySecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApiKeyServiceRegenerateApiKeySecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type ApiKeyServiceRegenerateWorkspaceApiKeySecretRequest = {
    organizationId: string;
    workspaceId: string;
    id: string;
    body: AkuityApikeyV1RegenerateWorkspaceApiKeySecretRequest;
  };

  export class ApiKeyServiceRegenerateWorkspaceApiKeySecretError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApiKeyServiceRegenerateWorkspaceApiKeySecretError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }
}
