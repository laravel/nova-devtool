import {
  dependentFormFieldProps,
  useDependentFormField,
  useFieldValue,
  useValidationErrors,
} from 'laravel-nova'
import { defineComponent } from 'vue'

const FormField = defineComponent({
  props: {
    ...dependentFormFieldProps,
    errors: { type: Object, default: undefined },
  },
  emits: ['field-changed', 'field-shown', 'field-hidden'],
  setup(props, { emit }) {
    const resourceId: string | number | undefined = props.resourceId
    const mode: string = props.mode

    const { value, currentlyIsVisible, currentlyIsReadonly, handleChange } =
      useDependentFormField(props, emit, {
        fill: formData => formData.append('color', String(value.value)),
        initialValue: (field, value) => field.value ?? value,
        onSyncedField: () => {},
      })

    const visible: boolean = currentlyIsVisible.value

    // @ts-expect-error
    useDependentFormField(props, emit, { unknown: true })

    return { resourceId, mode, visible, currentlyIsReadonly, handleChange }
  },
})

const DetailField = defineComponent({
  props: { field: { type: Object, required: true } },
  setup(props) {
    const { fieldValue } = useFieldValue(() => props.field)
    const { hasError, firstError } = useValidationErrors(() => props.field)

    // There may be nothing to show, and no error...
    const text: string = fieldValue.value ?? ''
    const error: string = firstError.value ?? ''

    // @ts-expect-error
    fieldValue.value.length
    // @ts-expect-error
    firstError.value.length

    return { text, error, hasError }
  },
})

export { DetailField, FormField }
