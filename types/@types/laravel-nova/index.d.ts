declare module 'laravel-nova' {
  export type HttpResponse = import("laravel-nova/types").HttpResponse;
  import { Errors as FormErrors } from 'laravel-nova/types'

  export class Errors extends FormErrors {}

  export const PreventsFormAbandonment: {
    data(): {
      formInteracted: boolean;
      navigateBackUsingHistory: boolean;
      formAbandonmentId: string;
    };
    methods: {
      trackFormInteraction(event: Event): void;
      allowLeavingForm(): void;
      preventLeavingForm(): void;
      updateFormStatus(): void;
      onUpdateFormStatus(): void;
      /** @deprecated Nova 6 no longer goes back through the browser's history. */
      enableNavigateBackUsingHistory(): void;
      /** @deprecated Nova 6 no longer goes back through the browser's history. */
      disableNavigateBackUsingHistory(): void;
      handleProceedingToPreviousPage(reset?: boolean): void;
      proceedToPreviousPage(url: string): void;
    };
    computed: {
      canLeaveForm(): boolean;
    };
  };
  export const PreventsModalAbandonment: {
    data(): {
      formInteracted: boolean;
    };
    methods: {
      trackFormInteraction(event: Event): void;
      allowLeavingModal(): void;
      preventLeavingModal(): void;
      updateModalStatus(): void;
      onUpdateFormStatus(): void;
      handleClose(): void;
      handlePreventModalAbandonmentOnClose(event: Event): void;
      handlePreventModalAbandonment(proceed: Function, revert: Function): Promise<void>;
    };
    computed: {
      canLeaveModal(): boolean;
    };
  };
  export const DependentFormField: {
    extends: typeof FormField;
    data(): {
      dependentFieldDebouncer: any;
      canceller: any;
      watchedFields: {};
      watchedEvents: {};
      syncedField: any;
      pivot: boolean;
      editMode: string;
    };
    methods: {
      setInitialValue(): void;
      fillIfVisible(formData: FormData, attribute: string, value: any): void;
      syncField(): void;
      onSyncedField(): void;
      emitOnSyncedFieldValueChange(): void;
      syncedFieldValueHasNotChanged(): boolean;
    };
    computed: {
      currentField(): any;
      currentlyIsVisible(): boolean;
      currentlyIsReadonly(): boolean;
      dependsOn(): string[];
      currentFieldValues(): {
          [key: string]: any;
      };
      dependentFieldValues(): {
          [key: string]: any;
      };
      encodedDependentFieldValues(): string;
      syncFieldEndpoint(): string;
    };
  };
  export const HandlesFormRequest: {
    data(): {
      validationErrors: Errors;
    };
    methods: {
      handleResponseError(error: HttpResponse): void;
      handleOnCreateResponseError(error: HttpResponse): void;
      handleOnUpdateResponseError(error: HttpResponse): void;
      resetErrors(): void;
    };
  };
  export const HandlesUploads: {
    data(): {
      isWorkingOnFileUploads: boolean;
      fileUploadsCount: number;
    };
    methods: {
      handleFileUploadFinished(): void;
      handleFileUploadStarted(): void;
      cancelWorkingOnFileUploads(): void;
    };
  };
  export const Localization: {
    methods: {
      __(key: string, replace?: {
        [key: string]: string;
      }): string;
    };
  };
  export const MetricBehavior: {
    methods: {
      fetch(): void;
      handleFetchCallback(): () => void;
    };
    computed: {
      metricEndpoint(): string;
      metricPayload(): {
          [key: string]: any;
      };
    };
  };
  export const FieldValue: {
    methods: {
      isEqualsToValue(value: any): boolean;
    };
    computed: {
      fieldAttribute(): string;
      fieldHasValue(): boolean;
      usesCustomizedDisplay(): boolean;
      fieldValue(): string | null;
      shouldDisplayAsHtml(): string | null;
    };
  };
  export const FormEvents: {
    methods: {
      emitFieldValue(attribute: string, value: any): void;
      emitFieldValueChange(attribute: string, value: any): void;
      getFieldAttributeValueEventName(attribute: string): string;
      getFieldAttributeChangeEventName(attribute: string): string;
    };
    computed: {
        fieldAttribute(): string;
        hasFormUniqueId(): boolean;
        fieldAttributeValueEventName(): string;
        fieldAttributeChangeEventName(): string;
    };
  };
  export const FormField: {
    extends: typeof FormEvents;
    data(): {
      value: any;
    };
    methods: {
      setInitialValue(): void;
      fieldDefaultValue(): string;
      fill(formData: FormData): void;
      fillIfVisible(formData: FormData, attribute: string, value: any): void;
      handleChange(event: Event): void;
      beforeRemove(): void;
      listenToValueChanges(value: any): void;
    };
    computed: {
      currentField(): any;
      placeholder(): string;
      isVisible(): boolean;
      isReadonly(): boolean;
      isActionRequest(): boolean;
    };
  };
  export const HandlesFieldAttachments: {
    data(): {
      draftId: string;
      files: any[];
      filesToRemove: any[];
  };
  methods: {
      uploadAttachment(file: any, { onUploadProgress, onCompleted, onFailure }: {
          onUploadProgress?: Function;
          onCompleted?: Function;
          onFailure?: Function;
      }): void;
      flagFileForRemoval(url: string): void;
      unflagFileForRemoval(url: string): void;
      clearAttachments(): void;
      clearFilesMarkedForRemoval(): void;
      fillAttachmentDraftId(formData: FormData): void;
    };
  };
  export const HandlesValidationErrors: {
    computed: {
      errorClasses(): string[];
      fieldAttribute(): string;
      validationKey(): string;
      hasError(): boolean;
      firstError(): string;
      nestedAttribute(): string | null;
      nestedValidationKey(): string | null;
    };
  };
  export const HasCards: {
    methods: {
      fetchCards(): Promise<void>;
    };
    computed: {
      shouldShowCards(): boolean;
      hasDetailOnlyCards(): boolean;
      extraCardParams(): null;
    };
  };
  export const HandlesPanelVisibility: {
    data(): {
      visibleFieldsForPanel: {[key: string]: boolean};
    };
    methods: {
      handleFieldShown(field: string): void;
      handleFieldHidden(field: string): void;
    };
    computed: {
      visibleFieldsCount(): number;
    };
  };
  export const CopiesToClipboard: {
    methods: {
      copyValueToClipboard(value: string): void;
    };
  };

  export const BehavesAsPanel: {
    emits: string[];
    props: string[];
    methods: {
      actionExecuted(): void;
    };
  };
  export const FieldSuggestions: {
    data(): {
      suggestionsUid: number;
    };
    computed: {
      suggestionsId(): string;
      suggestions(): string[];
      suggestionsAttributes(): {[key: string]: any};
    };
  };
  export const HandlesFieldAssistance: {
    props: {[key: string]: any};
    methods: {
      fetchAssistance(prompt: string, value: string | null, options?: {
        onDelta?: (suggestion: string) => void;
        signal?: AbortSignal;
      }): Promise<string>;
    };
    computed: {
      assistant(): Function | null;
    };
  };
  export const HandlesFieldPreviews: {
    props: {[key: string]: any};
    methods: {
      fetchPreviewContent(value: any): Promise<any>;
    };
  };
  export const InteractsWithDates: {
    computed: {
      userTimezone(): string;
      usesTwelveHourTime(): boolean;
    };
  };
  export const InteractsWithResourceInformation: {
    computed: {
      resourceInformation(): any;
      viaResourceInformation(): any;
      authorizedToCreate(): boolean;
    };
  };
  export const PerformsSearches: {
    data(): {
      search: string;
      selectedResourceId: any;
      availableResources: any[];
    };
    methods: {
      selectResource(resource: object | null): void;
      handleSearchCleared(): void;
      clearSelection(): void;
      performSearch(search: string): void;
      searchDebouncer(callback: () => void): void;
    };
  };
  export const TogglesTrashed: {
    data(): {
      withTrashed: boolean;
    };
    methods: {
      toggleWithTrashed(): void;
      enableWithTrashed(): void;
      disableWithTrashed(): void;
    };
  };

  export function mapProps(attributes: Array<string>): {[key: string]: any};
  export function useCopyValueToClipboard(): {copyValueToClipboard: (value: string) => void};

  // The composables have the types that are generated from Nova. An ambient module can't import from a relative path, but
  // it can refer to the type...
  export const useDragAndDrop: typeof import('../../../dist/vue/composables/useDragAndDrop').useDragAndDrop;
  export const useFieldValue: typeof import('../../../dist/vue/composables/useFieldValue').useFieldValue;
  export const useFilePreviews: typeof import('../../../dist/vue/composables/useFilePreviews').useFilePreviews;
  export const useFormEvents: typeof import('../../../dist/vue/composables/useFormEvents').useFormEvents;
  export const useFieldAssistance: typeof import('../../../dist/vue/composables/useFieldAssistance').useFieldAssistance;
  export const useFieldAttachments: typeof import('../../../dist/vue/composables/useFieldAttachments').useFieldAttachments;
  export const useFieldPreviews: typeof import('../../../dist/vue/composables/useFieldPreviews').useFieldPreviews;
  export const useFormField: typeof import('../../../dist/vue/composables/useFormField').useFormField;
  export const useLocalization: typeof import('../../../dist/vue/composables/useLocalization').useLocalization;
  export const useResourceInformation: typeof import('../../../dist/vue/composables/useResourceInformation').useResourceInformation;
  export const useResourceSearch: typeof import('../../../dist/vue/composables/useResourceSearch').useResourceSearch;
  export const useTeleportTarget: typeof import('../../../dist/vue/composables/useTeleportTarget').useTeleportTarget;
  export const useValidationErrors: typeof import('../../../dist/vue/composables/useValidationErrors').useValidationErrors;
}
