import type { LayoutPanel } from '../../js/types/layout';
/** A panel of a form. PHP may send its fields as an object, when their keys aren't in order. */
interface FormPanel<Field> {
    attribute?: string | null;
    fields: Field[] | Record<string, Field>;
}
/**
 * Put a form's fields in the panels of the page's layout.
 *
 * A field that the layout doesn't have still shows, behind the one before it or in its own panel: without it, the form
 * could fail on a field that nobody can see.
 *
 * @param panels The form's panels, with their fields.
 * @param layoutPanels The panels in the page's layout, with the attributes of their fields.
 */
export default function arrangeFormPanels<Field extends {
    attribute: string;
}, Panel extends FormPanel<Field>>(panels: Panel[] | Record<string, Panel>, layoutPanels: LayoutPanel[] | null | undefined): FormPanel<Field>[];
export {};
