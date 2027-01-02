import {
  useFieldValue,
  useFormField,
  useValidationErrors,
} from 'laravel-nova'
import { defineComponent } from 'vue'

const FormField = defineComponent({
  // Only its own...
  props: { size: { type: String, default: 'md' } },
  setup(props) {
    const size: string = props.size

    const { field, value, isVisible, isReadonly, firstError, handleChange } =
      useFormField({
        fill: formData => formData.append('color', String(value.value)),
        initialValue: (field, value) => field.value ?? value,
        onSyncedField: () => {},
      })

    const visible: boolean = isVisible.value
    const error: string = firstError.value ?? ''

    // @ts-expect-error
    useFormField({ unknown: true })

    return { size, field, visible, error, isReadonly, handleChange }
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
