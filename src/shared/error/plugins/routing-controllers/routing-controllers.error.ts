import { HttpError } from 'routing-controllers';
import { ErrorFormattedMessage, TErrorMessage } from '../../index.js';

export class RoutingControllersError extends HttpError {
    readonly type = 'ServerError' as const;
    readonly name: string;
    readonly properties: Record<string, unknown>;

    constructor(errorMessage: TErrorMessage, properties?: Record<string, unknown>) {
        properties = properties ?? {};

        const formattedErrorMessage = new ErrorFormattedMessage({
            message: errorMessage.message,
            properties,
        });

        super(errorMessage.httpCode, formattedErrorMessage.text);

        this.name = errorMessage.name;
        this.properties = properties;
    }
}
