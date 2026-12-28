import { defineComponent } from 'vue'
import {
  BehavesAsPanel,
  CopiesToClipboard,
  DependentFormField,
  FieldValue,
  FormField,
  HandlesFieldAssistance,
  HandlesValidationErrors,
  Localization,
} from 'laravel-nova'

export const Translated = defineComponent({
  mixins: [Localization],

  methods: {
    title(): string {
      return this.__('Users') + this.__(':count users', { count: '2' })
    },

    wrong(): string {
      // @ts-expect-error
      return this.__(1)
    },
  },
})

export const Field = defineComponent({
  mixins: [FormField, HandlesValidationErrors],

  props: ['resourceName', 'resourceId', 'field'],

  methods: {
    setInitialValue() {
      this.value = this.field.value || ''
    },

    fill(formData: FormData) {
      this.fillIfVisible(formData, this.fieldAttribute, this.value || '')
    },

    error(): string | false {
      return this.hasError && this.firstError
    },

    wrong() {
      // @ts-expect-error
      this.fillIfVisible('not form data', this.fieldAttribute, this.value)
    },
  },
})

export const DependentField = defineComponent({
  mixins: [DependentFormField],

  methods: {
    fill(formData: FormData) {
      this.fillIfVisible(formData, this.fieldAttribute, this.value || this.currentField.value)
    },

    onSyncedField() {
      this.emitFieldValueChange(this.fieldAttribute, this.value)
    },
  },
})

export const DisplayedField = defineComponent({
  mixins: [CopiesToClipboard, FieldValue],

  methods: {
    copy() {
      if (this.fieldHasValue) this.copyValueToClipboard(this.fieldValue ?? '')
    },
  },
})

export const Panel = defineComponent({
  mixins: [BehavesAsPanel],

  props: ['resourceName', 'resourceId', 'panel'],

  methods: {
    fields(): unknown[] {
      return this.panel.fields
    },
  },
})

export const AssistedField = defineComponent({
  mixins: [HandlesFieldAssistance],

  props: ['field'],

  methods: {
    assist(): Promise<string> {
      return this.fetchAssistance('Shorten', this.field.value)
    },
  },
})
