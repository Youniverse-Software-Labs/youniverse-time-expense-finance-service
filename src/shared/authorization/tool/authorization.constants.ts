/**
 * The plugin/middleware looks for this key in a request's header.
 * Message Headers: it says "Field names are case-insensitive." That's the why node HTTP sets all headers to lower case automatically.
 */
export const AUTHORIZATION_TOKEN_HEADER = 'authorization' as const;
/**
 * Field names in azure
 */
export const ROLES_FIELD = 'roles' as const;
export const NAME_FIELD = 'name' as const;
export const EMAIL_FIELD = 'upn' as const;
