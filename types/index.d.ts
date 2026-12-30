import type { App, Component } from "vue";
import type { AppConfig, default as VueNova } from "../dist/vue/nova";
import type { Form, Errors } from "../dist/js/util/FormValidation";

/** The global `Nova` object. What it inherits doesn't know Vue, so these methods get its types here. */
interface Nova extends VueNova {
  booting(callback: (app: App, store?: object) => void): void;
  booted(callback: (app: App, store?: object) => void): void;
  inertia(name: string, component: Component | { load(): Promise<Component> }): void;
  extendPage(name: string, callback: (page: Component) => Component): void;
  slot(name: string, component: Component, options?: { priority?: number }): void;
  slotComponents(name: string): Array<{ key: number; component: Component; priority: number }>;
}

/** The response of a request that `Nova.request()` made. */
export type HttpResponse = import("../dist/js/nova").HttpResponse;

/** A command for the search palette, and the page it receives. */
export type PaletteCommand = import("../dist/vue/nova").PaletteCommand;
export type PaletteContext = import("../dist/vue/nova").PaletteContext;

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
