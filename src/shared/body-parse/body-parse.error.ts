import { ErrorMessage } from '../error/index.js';

export class BodyParseError extends ErrorMessage {
    static REQUEST_BODY_PARSE_ERROR = {
        httpCode: 400,
        name: 'PARSE_ERROR',
        message: 'Request body invalid.',
    };
}
