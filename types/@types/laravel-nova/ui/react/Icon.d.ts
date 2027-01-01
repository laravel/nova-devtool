import type { SVGProps } from 'react';
import type { IconType } from '../types';
export type IconProps = Omit<SVGProps<SVGSVGElement>, 'name' | 'type'> & {
    /** The name of a Heroicon, such as `arrow-path`. One that doesn't exist renders nothing. */
    name?: string;
    type?: IconType;
};
export declare function Icon({ name, type, className, ...props }: IconProps): import("react").JSX.Element | null;
