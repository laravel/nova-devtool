import type { AppConfig, default as Nova } from "../dist/js/nova";
import type { Form, Errors } from "../dist/js/util/FormValidation";

/** The response of a request that `Nova.request()` made. */
export type HttpResponse = import("../dist/js/nova").HttpResponse;

/** A command for the search palette, and the page it receives. */
export type PaletteCommand = import("../dist/js/nova").PaletteCommand;
export type PaletteContext = import("../dist/js/nova").PaletteContext;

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
