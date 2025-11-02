import { CommonError } from '#app/shared/error/error/index.js';

export const HTTP_CODE_INTERCEPT_LIBRARY = {
    '401': CommonError.UNAUTHORIZED,
    '403': CommonError.FORBIDDEN,
    '404': CommonError.NOT_FOUND,
    '500': CommonError.INTERNAL_SERVER_ERROR,
} as const;

export const HTTP_CODE_INTERCEPT_DEFAULT = CommonError.INTERNAL_SERVER_ERROR;
