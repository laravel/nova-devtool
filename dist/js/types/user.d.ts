/** The user who is signed in to Nova. */
export interface User {
    id: number | string;
    name?: string | null;
    email?: string | null;
    avatar?: string | null;
    impersonating?: boolean;
    [key: string]: unknown;
}
/** A passkey of the user, to sign in with. */
export interface Passkey {
    id: number | string;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
}
