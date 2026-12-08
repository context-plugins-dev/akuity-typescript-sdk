import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import {
  akuitySystemV1GetAgentVersionResponseSchema,
  type AkuitySystemV1GetAgentVersionResponse,
} from "../models/akuity-system-v1-get-agent-version-response.js";
import {
  akuitySystemV1GetAnnouncementResponseSchema,
  type AkuitySystemV1GetAnnouncementResponse,
} from "../models/akuity-system-v1-get-announcement-response.js";
import {
  akuitySystemV1GetArgoCdAgentSizeSpecResponseSchema,
  type AkuitySystemV1GetArgoCdAgentSizeSpecResponse,
} from "../models/akuity-system-v1-get-argo-cd-agent-size-spec-response.js";
import {
  akuitySystemV1GetKargoAgentSizeSpecResponseSchema,
  type AkuitySystemV1GetKargoAgentSizeSpecResponse,
} from "../models/akuity-system-v1-get-kargo-agent-size-spec-response.js";
import {
  akuitySystemV1GetSettingsResponseSchema,
  type AkuitySystemV1GetSettingsResponse,
} from "../models/akuity-system-v1-get-settings-response.js";
import {
  akuitySystemV1GetStatusResponseSchema,
  type AkuitySystemV1GetStatusResponse,
} from "../models/akuity-system-v1-get-status-response.js";
import {
  akuitySystemV1GetVersionResponseSchema,
  type AkuitySystemV1GetVersionResponse,
} from "../models/akuity-system-v1-get-version-response.js";
import {
  akuitySystemV1ListAgentVersionsResponseSchema,
  type AkuitySystemV1ListAgentVersionsResponse,
} from "../models/akuity-system-v1-list-agent-versions-response.js";
import {
  akuitySystemV1ListArgoCdExtensionsResponseSchema,
  type AkuitySystemV1ListArgoCdExtensionsResponse,
} from "../models/akuity-system-v1-list-argo-cd-extensions-response.js";
import {
  akuitySystemV1ListArgoCdImageUpadterVersionsResponseSchema,
  type AkuitySystemV1ListArgoCdImageUpadterVersionsResponse,
} from "../models/akuity-system-v1-list-argo-cd-image-upadter-versions-response.js";
import {
  akuitySystemV1ListArgoCdVersionsResponseSchema,
  type AkuitySystemV1ListArgoCdVersionsResponse,
} from "../models/akuity-system-v1-list-argo-cd-versions-response.js";
import {
  akuitySystemV1ListKargoVersionsResponseSchema,
  type AkuitySystemV1ListKargoVersionsResponse,
} from "../models/akuity-system-v1-list-kargo-versions-response.js";
import {
  akuitySystemV1ListValidEmailEventsResponseSchema,
  type AkuitySystemV1ListValidEmailEventsResponse,
} from "../models/akuity-system-v1-list-valid-email-events-response.js";
import {
  akuitySystemV1ListValidWebhookEventsResponseSchema,
  type AkuitySystemV1ListValidWebhookEventsResponse,
} from "../models/akuity-system-v1-list-valid-webhook-events-response.js";
import { googleRpcStatusSchema, type GoogleRpcStatus } from "../models/google-rpc-status.js";
import type { Servers } from "../servers.js";

export class SystemService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Agent Version
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceGetAgentVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceGetAgentVersion(
    options?: RequestOptions,
  ): ApiPromise<AkuitySystemV1GetAgentVersionResponse, SystemService.SystemServiceGetAgentVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/agent/version"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1GetAgentVersionResponseSchema },
        errorFactory: SystemService.SystemServiceGetAgentVersionError,
      },
      options,
    );
  }

  /**
   * Get Announcement
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceGetAnnouncementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceGetAnnouncement(
    options?: RequestOptions,
  ): ApiPromise<AkuitySystemV1GetAnnouncementResponse, SystemService.SystemServiceGetAnnouncementError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/announcement"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1GetAnnouncementResponseSchema },
        errorFactory: SystemService.SystemServiceGetAnnouncementError,
      },
      options,
    );
  }

  /**
   * Get Argo CDAgent Size Spec
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceGetArgoCdAgentSizeSpecError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceGetArgoCdAgentSizeSpec(
    options?: RequestOptions,
  ): ApiPromise<
    AkuitySystemV1GetArgoCdAgentSizeSpecResponse,
    SystemService.SystemServiceGetArgoCdAgentSizeSpecError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/cd/agent-size-spec"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1GetArgoCdAgentSizeSpecResponseSchema },
        errorFactory: SystemService.SystemServiceGetArgoCdAgentSizeSpecError,
      },
      options,
    );
  }

  /**
   * Get Kargo Agent Size Spec
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceGetKargoAgentSizeSpecError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceGetKargoAgentSizeSpec(
    options?: RequestOptions,
  ): ApiPromise<
    AkuitySystemV1GetKargoAgentSizeSpecResponse,
    SystemService.SystemServiceGetKargoAgentSizeSpecError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/kargo/agent-size-spec"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1GetKargoAgentSizeSpecResponseSchema },
        errorFactory: SystemService.SystemServiceGetKargoAgentSizeSpecError,
      },
      options,
    );
  }

  /**
   * Get Settings
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceGetSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceGetSettings(
    options?: RequestOptions,
  ): ApiPromise<AkuitySystemV1GetSettingsResponse, SystemService.SystemServiceGetSettingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/settings"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1GetSettingsResponseSchema },
        errorFactory: SystemService.SystemServiceGetSettingsError,
      },
      options,
    );
  }

  /**
   * Get Status
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceGetStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceGetStatus(
    options?: RequestOptions,
  ): ApiPromise<AkuitySystemV1GetStatusResponse, SystemService.SystemServiceGetStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/status"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1GetStatusResponseSchema },
        errorFactory: SystemService.SystemServiceGetStatusError,
      },
      options,
    );
  }

  /**
   * Get Version
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceGetVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceGetVersion(
    options?: RequestOptions,
  ): ApiPromise<AkuitySystemV1GetVersionResponse, SystemService.SystemServiceGetVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/version"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1GetVersionResponseSchema },
        errorFactory: SystemService.SystemServiceGetVersionError,
      },
      options,
    );
  }

  /**
   * List Agent Versions
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceListAgentVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceListAgentVersions(
    options?: RequestOptions,
  ): ApiPromise<AkuitySystemV1ListAgentVersionsResponse, SystemService.SystemServiceListAgentVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/agent/versions"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1ListAgentVersionsResponseSchema },
        errorFactory: SystemService.SystemServiceListAgentVersionsError,
      },
      options,
    );
  }

  /**
   * List Argo CDExtensions
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceListArgoCdExtensionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceListArgoCdExtensions(
    options?: RequestOptions,
  ): ApiPromise<
    AkuitySystemV1ListArgoCdExtensionsResponse,
    SystemService.SystemServiceListArgoCdExtensionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/cd/extensions"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1ListArgoCdExtensionsResponseSchema },
        errorFactory: SystemService.SystemServiceListArgoCdExtensionsError,
      },
      options,
    );
  }

  /**
   * List Argo CDImage Upadter Versions
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceListArgoCdImageUpadterVersionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceListArgoCdImageUpadterVersions(
    options?: RequestOptions,
  ): ApiPromise<
    AkuitySystemV1ListArgoCdImageUpadterVersionsResponse,
    SystemService.SystemServiceListArgoCdImageUpadterVersionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/image-updater/versions"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1ListArgoCdImageUpadterVersionsResponseSchema },
        errorFactory: SystemService.SystemServiceListArgoCdImageUpadterVersionsError,
      },
      options,
    );
  }

  /**
   * List Argo CDVersions
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceListArgoCdVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceListArgoCdVersions(
    options?: RequestOptions,
  ): ApiPromise<
    AkuitySystemV1ListArgoCdVersionsResponse,
    SystemService.SystemServiceListArgoCdVersionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/cd/versions"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1ListArgoCdVersionsResponseSchema },
        errorFactory: SystemService.SystemServiceListArgoCdVersionsError,
      },
      options,
    );
  }

  /**
   * List Kargo Versions
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceListKargoVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceListKargoVersions(
    options?: RequestOptions,
  ): ApiPromise<AkuitySystemV1ListKargoVersionsResponse, SystemService.SystemServiceListKargoVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/kargo/versions"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1ListKargoVersionsResponseSchema },
        errorFactory: SystemService.SystemServiceListKargoVersionsError,
      },
      options,
    );
  }

  /**
   * List Valid Email Events
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceListValidEmailEventsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceListValidEmailEvents(
    options?: RequestOptions,
  ): ApiPromise<
    AkuitySystemV1ListValidEmailEventsResponse,
    SystemService.SystemServiceListValidEmailEventsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/email/valid-events"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1ListValidEmailEventsResponseSchema },
        errorFactory: SystemService.SystemServiceListValidEmailEventsError,
      },
      options,
    );
  }

  /**
   * List Valid Webhook Events
   *
   * @returns OK
   *
   * @throws {@link SystemService.SystemServiceListValidWebhookEventsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AkuityError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  systemServiceListValidWebhookEvents(
    options?: RequestOptions,
  ): ApiPromise<
    AkuitySystemV1ListValidWebhookEventsResponse,
    SystemService.SystemServiceListValidWebhookEventsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/system/webhook/valid-events"),
        auth: this.#auth.basicAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: akuitySystemV1ListValidWebhookEventsResponseSchema },
        errorFactory: SystemService.SystemServiceListValidWebhookEventsError,
      },
      options,
    );
  }
}

export namespace SystemService {
  export class SystemServiceGetAgentVersionError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceGetAgentVersionError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceGetAnnouncementError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceGetAnnouncementError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceGetArgoCdAgentSizeSpecError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceGetArgoCdAgentSizeSpecError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceGetKargoAgentSizeSpecError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceGetKargoAgentSizeSpecError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceGetSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceGetSettingsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceGetStatusError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceGetStatusError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceGetVersionError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceGetVersionError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceListAgentVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceListAgentVersionsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceListArgoCdExtensionsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceListArgoCdExtensionsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceListArgoCdImageUpadterVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceListArgoCdImageUpadterVersionsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceListArgoCdVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceListArgoCdVersionsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceListKargoVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceListKargoVersionsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceListValidEmailEventsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceListValidEmailEventsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }

  export class SystemServiceListValidWebhookEventsError extends ApiError {
    declare readonly payload:
      | Declared<"googleRpcStatus", GoogleRpcStatus>
      | Declared<"googleRpcStatus2", GoogleRpcStatus>
      | Declared<"googleRpcStatus3", GoogleRpcStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemServiceListValidWebhookEventsError> = [
      { on: 401, kind: "googleRpcStatus", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 403, kind: "googleRpcStatus2", decode: { kind: "json", schema: googleRpcStatusSchema } },
      { on: 404, kind: "googleRpcStatus3", decode: { kind: "json", schema: googleRpcStatusSchema } },
    ];
  }
}
