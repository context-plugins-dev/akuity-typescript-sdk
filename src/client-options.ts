import type { BasicAuthCredentials } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * HTTP Basic auth: username = AKUITY_API_KEY_ID, password = AKUITY_API_KEY_SECRET.
   *
   * @remarks
   * Unset, it is read from `AKUITY_BASIC_AUTH_USERNAME` and `AKUITY_BASIC_AUTH_PASSWORD`.
   */
  readonly basicAuth?: BasicAuthCredentials | undefined;
};

type ServerOptions = {
  /** Akuity Platform (SaaS) */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
