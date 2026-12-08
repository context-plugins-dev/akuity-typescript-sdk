import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  akuityAuthV1GetDeviceCodeResponseSchema,
  type AkuityAuthV1GetDeviceCodeResponse,
} from "../models/akuity-auth-v1-get-device-code-response.js";
import {
  akuityAuthV1GetDeviceTokenRequestSchema,
  type AkuityAuthV1GetDeviceTokenRequest,
} from "../models/akuity-auth-v1-get-device-token-request.js";
import {
  akuityAuthV1GetDeviceTokenResponseSchema,
  type AkuityAuthV1GetDeviceTokenResponse,
} from "../models/akuity-auth-v1-get-device-token-response.js";
import {
  akuityAuthV1GetOidcProviderDetailsResponseSchema,
  type AkuityAuthV1GetOidcProviderDetailsResponse,
} from "../models/akuity-auth-v1-get-oidc-provider-details-response.js";
import { googleRpcStatusSchema, type GoogleRpcStatus } from "../models/google-rpc-status.js";
import type { Servers } from "../servers.js";

export class AuthService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Device Code
   *
   * @returns OK
   *
   * @throws {@link AuthService.AuthServiceGetDeviceCodeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authServiceGetDeviceCode(
    options?: RequestOptions,
  ): ApiPromise<AkuityAuthV1GetDeviceCodeResponse, AuthService.AuthServiceGetDeviceCodeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/auth/device-code"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityAuthV1GetDeviceCodeResponseSchema },
        errorFactory: AuthService.AuthServiceGetDeviceCodeError,
      },
      options,
    );
  }

  /**
   * Get Device Token
   *
   * @returns OK
   *
   * @throws {@link AuthService.AuthServiceGetDeviceTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authServiceGetDeviceToken(
    request: AuthService.AuthServiceGetDeviceTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<AkuityAuthV1GetDeviceTokenResponse, AuthService.AuthServiceGetDeviceTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/auth/device-token"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityAuthV1GetDeviceTokenRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityAuthV1GetDeviceTokenResponseSchema },
        errorFactory: AuthService.AuthServiceGetDeviceTokenError,
      },
      options,
    );
  }

  /**
   * Get OIDCProvider Details
   *
   * @returns OK
   *
   * @throws {@link AuthService.AuthServiceGetOidcProviderDetailsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authServiceGetOidcProviderDetails(
    request: AuthService.AuthServiceGetOidcProviderDetailsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    AkuityAuthV1GetOidcProviderDetailsResponse,
    AuthService.AuthServiceGetOidcProviderDetailsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/oidc/provider-details"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [{ name: "discoveryUrl", value: request.discoveryUrl, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityAuthV1GetOidcProviderDetailsResponseSchema },
        errorFactory: AuthService.AuthServiceGetOidcProviderDetailsError,
      },
      options,
    );
  }

  /**
   * Refresh Access Token
   *
   * @returns OK
   *
   * @throws {@link AuthService.AuthServiceRefreshAccessTokenError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authServiceRefreshAccessToken(
    request: AuthService.AuthServiceRefreshAccessTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AuthService.AuthServiceRefreshAccessTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/auth/refresh-token"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AuthService.AuthServiceRefreshAccessTokenError,
      },
      options,
    );
  }
}

export namespace AuthService {
  export class AuthServiceGetDeviceCodeError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<AuthServiceGetDeviceCodeError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type AuthServiceGetDeviceTokenRequest = {
    body: AkuityAuthV1GetDeviceTokenRequest;
  };

  export class AuthServiceGetDeviceTokenError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<AuthServiceGetDeviceTokenError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type AuthServiceGetOidcProviderDetailsRequest = {
    discoveryUrl?: string;
  };

  export class AuthServiceGetOidcProviderDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<AuthServiceGetOidcProviderDetailsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type AuthServiceRefreshAccessTokenRequest = {
    body: Record<string, unknown>;
  };

  export class AuthServiceRefreshAccessTokenError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<AuthServiceRefreshAccessTokenError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }
}
