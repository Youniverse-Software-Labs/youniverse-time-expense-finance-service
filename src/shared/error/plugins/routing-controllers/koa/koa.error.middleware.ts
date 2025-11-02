import { ParameterizedContext, Next } from 'koa';
import { RoutingControllersError } from '../routing-controllers.error.js';
import { getLogger } from '#app/shared/logging/index.js';
import { isInternalError } from '../../error.is-internal.js';
import { toMessage } from '../../error.parse-message.js';
import { toInternal } from '../../error.to-internal.js';
/**
 * Return JSON
 * If thrown error isnt implemented explicitly
 * Return 500 internal
 * @param {ParameterizedContext} ctx
 * @param {Next} next
 */
export const KoaErrorMiddleware = async (ctx: ParameterizedContext, next: Next): Promise<void> => {
    try {
        await next();
    } catch (error: unknown) {
        const l = getLogger();
        const isInternal = isInternalError(error);
        if (isInternal) {
            l.child({
                cls: 'KoaErrorMiddleware',
                ctx: error,
            }).error('server error caught');
            ctx.status = (error as RoutingControllersError).httpCode;
            ctx.body = error;
        } else {
            const internalServerError = new RoutingControllersError(toInternal(error), {
                message: toMessage(error),
            });
            l.child({
                cls: 'KoaErrorMiddleware',
                ctx: internalServerError,
            }).error('3rd party error caught');
            ctx.status = internalServerError.httpCode;
            ctx.body = internalServerError;
        }
    }
};
