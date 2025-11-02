import { ErrorMessage } from '#app/shared/error/index.js';

export class UserDeserializationError extends ErrorMessage {
    static INVALID_FORMAT = {
        httpCode: 401,
        name: 'ACTIVE_DIRECTORY_USER_INVALID_FORMAT',
        message: 'User parsing error. Active Directory User provided format invalid.',
    };
    static MISSING_NAME = {
        httpCode: 401,
        name: 'ACTIVE_DIRECTORY_USER_MISSING_NAME',
        message: 'User parsing error. Active Directory User missing name field.',
    };
    static MISSING_ROLES = {
        httpCode: 401,
        name: 'ACTIVE_DIRECTORY_USER_MISSING_ROLES',
        message: 'User parsing error. Active Directory User roles name field.',
    };
    static MISSING_EMAIL = {
        httpCode: 401,
        name: 'ACTIVE_DIRECTORY_USER_MISSING_EMAIL',
        message: 'User parsing error. Active Directory User email name field.',
    };
    static INVALID_NAME = {
        httpCode: 401,
        name: 'ACTIVE_DIRECTORY_USER_INVALID_NAME',
        message: 'User parsing error. Active Directory User name field invalid.',
    };
    static INVALID_ROLES = {
        httpCode: 401,
        name: 'ACTIVE_DIRECTORY_USER_INVALID_ROLES',
        message: 'User parsing error. Active Directory User roles field invalid.',
    };
    static INVALID_EMAIL = {
        httpCode: 401,
        name: 'ACTIVE_DIRECTORY_USER_INVALID_EMAIL',
        message: 'User parsing error. Active Directory User email field invalid.',
    };
}

export class AuthorizationError extends ErrorMessage {
    static INVALID_TOKEN = {
        httpCode: 401,
        name: 'JWT_TOKEN_INVALID',
        message: 'Provided authorization token not valid.',
    };
    static EXPIRED_TOKEN = {
        httpCode: 401,
        name: 'JWT_TOKEN_EXPIRED',
        message: 'Provided authorization token expired..',
    };
}
