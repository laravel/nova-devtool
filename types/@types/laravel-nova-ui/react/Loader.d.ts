import type { SVGProps } from 'react';
export type LoaderProps = Omit<SVGProps<SVGSVGElement>, 'width'> & {
    /** In pixels. */
    width?: number;
    fillColor?: string;
};
export declare function Loader({ width, fillColor, className, style, ...props }: LoaderProps): import("react").JSX.Element;
