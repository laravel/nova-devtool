declare namespace _default {
    namespace computed {
        function paletteCommands(): any[];
        function paletteContext(): {};
    }
    namespace watch {
        export namespace paletteCommands_1 {
            let immediate: boolean;
            function handler(commands: any): void;
        }
        export { paletteCommands_1 as paletteCommands };
        export namespace paletteContext_1 {
            let immediate_1: boolean;
            export { immediate_1 as immediate };
            export function handler(context: any): void;
        }
        export { paletteContext_1 as paletteContext };
    }
    function beforeUnmount(): void;
}
export default _default;
