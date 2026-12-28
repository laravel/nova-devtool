import type { AppConfig, default as Nova } from "../dist/js/nova";
import type { Form, Errors } from "../dist/js/util/FormValidation";

/** The response of a request that `Nova.request()` made. */
export type HttpResponse = import("../dist/js/nova").HttpResponse;

export {
  AppConfig,
  Nova,
  Form,
  Errors
}

declare global {
  interface Window {
    createNovaApp: (config: AppConfig) => Nova;
    Nova: Nova;
  }
}
