import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  akuityCustomroleV1CreateCustomRoleRequestSchema,
  type AkuityCustomroleV1CreateCustomRoleRequest,
} from "../models/akuity-customrole-v1-create-custom-role-request.js";
import {
  akuityCustomroleV1CreateCustomRoleResponseSchema,
  type AkuityCustomroleV1CreateCustomRoleResponse,
} from "../models/akuity-customrole-v1-create-custom-role-response.js";
import {
  akuityCustomroleV1GetCustomRoleResponseSchema,
  type AkuityCustomroleV1GetCustomRoleResponse,
} from "../models/akuity-customrole-v1-get-custom-role-response.js";
import {
  akuityCustomroleV1ListCustomRolesResponseSchema,
  type AkuityCustomroleV1ListCustomRolesResponse,
} from "../models/akuity-customrole-v1-list-custom-roles-response.js";
import {
  akuityCustomroleV1UpdateCustomRoleRequestSchema,
  type AkuityCustomroleV1UpdateCustomRoleRequest,
} from "../models/akuity-customrole-v1-update-custom-role-request.js";
import {
  akuityCustomroleV1UpdateCustomRoleResponseSchema,
  type AkuityCustomroleV1UpdateCustomRoleResponse,
} from "../models/akuity-customrole-v1-update-custom-role-response.js";
import { googleRpcStatusSchema, type GoogleRpcStatus } from "../models/google-rpc-status.js";
import type { Servers } from "../servers.js";

export class CustomRoleService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Custom Role
   *
   * @returns OK
   *
   * @throws {@link CustomRoleService.CustomRoleServiceCreateCustomRoleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  customRoleServiceCreateCustomRole(
    request: CustomRoleService.CustomRoleServiceCreateCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityCustomroleV1CreateCustomRoleResponse,
    CustomRoleService.CustomRoleServiceCreateCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/customroles"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityCustomroleV1CreateCustomRoleRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityCustomroleV1CreateCustomRoleResponseSchema },
        errorFactory: CustomRoleService.CustomRoleServiceCreateCustomRoleError,
      },
      options,
    );
  }

  /**
   * Delete Custom Role
   *
   * @returns OK
   *
   * @throws {@link CustomRoleService.CustomRoleServiceDeleteCustomRoleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  customRoleServiceDeleteCustomRole(
    request: CustomRoleService.CustomRoleServiceDeleteCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomRoleService.CustomRoleServiceDeleteCustomRoleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/customroles/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomRoleService.CustomRoleServiceDeleteCustomRoleError,
      },
      options,
    );
  }

  /**
   * Get Custom Role
   *
   * @returns OK
   *
   * @throws {@link CustomRoleService.CustomRoleServiceGetCustomRoleError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  customRoleServiceGetCustomRole(
    request: CustomRoleService.CustomRoleServiceGetCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityCustomroleV1GetCustomRoleResponse,
    CustomRoleService.CustomRoleServiceGetCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/customroles/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityCustomroleV1GetCustomRoleResponseSchema },
        errorFactory: CustomRoleService.CustomRoleServiceGetCustomRoleError,
      },
      options,
    );
  }

  /**
   * List Custom Roles
   *
   * @returns OK
   *
   * @throws {@link CustomRoleService.CustomRoleServiceListCustomRolesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  customRoleServiceListCustomRoles(
    request: CustomRoleService.CustomRoleServiceListCustomRolesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    AkuityCustomroleV1ListCustomRolesResponse,
    CustomRoleService.CustomRoleServiceListCustomRolesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/customroles"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [{ name: "organizationId", value: request.organizationId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuityCustomroleV1ListCustomRolesResponseSchema },
        errorFactory: CustomRoleService.CustomRoleServiceListCustomRolesError,
      },
      options,
    );
  }

  /**
   * Update Custom Role
   *
   * @returns OK
   *
   * @throws {@link CustomRoleService.CustomRoleServiceUpdateCustomRoleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  customRoleServiceUpdateCustomRole(
    request: CustomRoleService.CustomRoleServiceUpdateCustomRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AkuityCustomroleV1UpdateCustomRoleResponse,
    CustomRoleService.CustomRoleServiceUpdateCustomRoleError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/customroles/{id}"),
        auth: this.#auth.basicAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: akuityCustomroleV1UpdateCustomRoleRequestSchema },
      },
      {
        success: { kind: "json", schema: akuityCustomroleV1UpdateCustomRoleResponseSchema },
        errorFactory: CustomRoleService.CustomRoleServiceUpdateCustomRoleError,
      },
      options,
    );
  }
}

export namespace CustomRoleService {
  export type CustomRoleServiceCreateCustomRoleRequest = {
    body: AkuityCustomroleV1CreateCustomRoleRequest;
  };

  export class CustomRoleServiceCreateCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomRoleServiceCreateCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type CustomRoleServiceDeleteCustomRoleRequest = {
    id: string;
  };

  export class CustomRoleServiceDeleteCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomRoleServiceDeleteCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type CustomRoleServiceGetCustomRoleRequest = {
    id: string;
  };

  export class CustomRoleServiceGetCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomRoleServiceGetCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type CustomRoleServiceListCustomRolesRequest = {
    organizationId?: string;
  };

  export class CustomRoleServiceListCustomRolesError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomRoleServiceListCustomRolesError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export type CustomRoleServiceUpdateCustomRoleRequest = {
    id: string;
    body: AkuityCustomroleV1UpdateCustomRoleRequest;
  };

  export class CustomRoleServiceUpdateCustomRoleError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomRoleServiceUpdateCustomRoleError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }
}
