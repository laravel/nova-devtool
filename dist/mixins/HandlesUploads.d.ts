declare namespace _default {
    function data(): {
        isWorkingOnFileUploads: boolean;
        fileUploadsCount: number;
    };
    namespace methods {
        /**
         * Handle file upload finishing
         */
        function handleFileUploadFinished(): void;
        /**
         * Handle file upload starting
         */
        function handleFileUploadStarted(): void;
        function cancelWorkingOnFileUploads(): void;
    }
}
export default _default;
