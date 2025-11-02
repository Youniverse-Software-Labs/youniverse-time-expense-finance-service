import { ErrorMessage } from '#app/shared/error/index.js';

export class TransactionError extends ErrorMessage {
    static CSV_MISSING = {
        httpCode: 422,
        name: 'CSV_FILE_MISSING',
        message: 'CSV file not found in request.',
    };
    static CSV_ERROR = {
        httpCode: 400,
        name: 'CSV_FILE_NOT_FORMATTED_CORRECTLY',
        message: 'CSV file is not in correct format.',
    };

    static INCOMING_STREAM_REJECT = {
        httpCode: 500,
        name: 'INCOMING_STREAM_REJECT',
        message: 'Incoming stream parsing rejected with error :error',
    };
    static UNSUPPORTED_MIMETYPE = {
        httpCode: 500,
        name: 'MIMETYPE_NOT_SUPPORTED',
        message: ':mimeType not supported',
    };
}
