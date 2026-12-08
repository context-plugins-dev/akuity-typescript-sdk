import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ApiKeyService } from "./resources/api-key-service.js";
import { ArgoCdService } from "./resources/argo-cd-service.js";
import { AuthService } from "./resources/auth-service.js";
import { CustomRoleService } from "./resources/custom-role-service.js";
import { ExtensionService } from "./resources/extension-service.js";
import { KargoService } from "./resources/kargo-service.js";
import { OrganizationService } from "./resources/organization-service.js";
import { SystemService } from "./resources/system-service.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * The API Keys surface of the Akuity Platform REST API (grpc-gateway projection of apikey/v1).
 * Derived mechanically from the protobuf service descriptors and google.api.http annotations
 * published in the akuity/api-client-go Go module.
 */
export class AkuityClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #apiKeyService?: ApiKeyService;
  #argoCdService?: ArgoCdService;
  #authService?: AuthService;
  #customRoleService?: CustomRoleService;
  #extensionService?: ExtensionService;
  #kargoService?: KargoService;
  #organizationService?: OrganizationService;
  #systemService?: SystemService;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AKUITY_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AkuityClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get apiKeyService(): ApiKeyService {
    return (this.#apiKeyService ??= new ApiKeyService(this.#rawClient, this.#servers, this.#auth));
  }

  get argoCdService(): ArgoCdService {
    return (this.#argoCdService ??= new ArgoCdService(this.#rawClient, this.#servers, this.#auth));
  }

  get authService(): AuthService {
    return (this.#authService ??= new AuthService(this.#rawClient, this.#servers, this.#auth));
  }

  get customRoleService(): CustomRoleService {
    return (this.#customRoleService ??= new CustomRoleService(this.#rawClient, this.#servers, this.#auth));
  }

  get extensionService(): ExtensionService {
    return (this.#extensionService ??= new ExtensionService(this.#rawClient, this.#servers, this.#auth));
  }

  get kargoService(): KargoService {
    return (this.#kargoService ??= new KargoService(this.#rawClient, this.#servers, this.#auth));
  }

  get organizationService(): OrganizationService {
    return (this.#organizationService ??= new OrganizationService(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get systemService(): SystemService {
    return (this.#systemService ??= new SystemService(this.#rawClient, this.#servers, this.#auth));
  }
}
