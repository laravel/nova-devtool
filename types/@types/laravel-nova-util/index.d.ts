declare module 'laravel-nova-util' {
  import type { Component, ComponentPublicInstance, VNode } from 'vue';

  export type LazyPage = { load(): Promise<Component> };

  /** What `reloadPageProp()` resolves with when the reload is cancelled. */
  export const cancelled: unique symbol;

  export function boxHasHeight(field: { box?: { control?: string[] } }): boolean;
  export function chartTicks(values: number[], count?: number): number[];
  export function dataGet(target: any, path: string): any;
  export function escapeUnicode(str: string): string;
  export function filled(value: any): boolean;
  export function formatDate(value: string): string;
  export function formatDateTime(value: string, timeZone?: string | null): string;
  export function hasPageProp(vm: ComponentPublicInstance, prop: string): boolean;
  export function hourCycle(locale: string): number;
  export function increaseOrDecrease(currentValue: number, startingValue: number): number | null;
  export function isMac(userAgent?: string): boolean;

  /** Register an Inertia page that's loaded on its first visit: `Nova.inertia('Tool', lazyPage(loader))`. */
  export function lazyPage(loader: () => Promise<Component>): LazyPage;
  export function mediaKind(mimeType: string | null | undefined): 'image' | 'audio' | 'video' | null;
  export function minimum<T>(originalPromise: Promise<T>, delay?: number): Promise<T>;
  export function modifierKeyLabel(userAgent?: string): string;
  export function opensInNewTab(event: MouseEvent | KeyboardEvent | null | undefined): boolean;
  export function parseContentDisposition(header: string | null | undefined): {
    type: string | null;
    fileName: string | null;
  };
  export function parseEventStream(text: string, offset?: number): {
    events: Array<{ event: string; data: string }>;
    offset: number;
  };
  export function pollWhileVisible(interval: number, callback: () => void): { stop: () => void };
  export function prefetchLink(
    resourceName: string | null,
    enabled: boolean,
    config?: (key: string) => any
  ): { prefetch?: string; cacheFor?: string };
  export function reloadPageProp(
    prop: string,
    options?: {
      router?: object;
      data?: object;
      onCancelToken?: (token: { cancel: () => void }) => void;
    }
  ): Promise<any | typeof cancelled>;
  export function renderSlotFragments(children: VNode[] | null | undefined): VNode[];
  export function singularOrPlural(value: number, suffix: any): string;
  export function spanClass(width: string | null | undefined): string;
  export function tap<T>(value: T, callback: (value: T) => void): T;
  export function waitForPageProp(vm: ComponentPublicInstance, prop: string): {
    promise: Promise<any>;
    stop: () => void;
  };
  export function withQuery(href: string, query: Record<string, string | number>): string;
}
