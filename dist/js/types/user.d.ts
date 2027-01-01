/** The user who is signed in to Nova. */
export interface User {
    id: number | string;
    name?: string | null;
    email?: string | null;
    avatar?: string | null;
    impersonating?: boolean;
    [key: string]: unknown;
}
