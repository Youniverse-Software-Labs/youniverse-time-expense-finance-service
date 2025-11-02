import { TAlsServerContext } from '#app/shared/async-local-storage/index.js';
import { AUTHORIZATION_TOKEN_HEADER, TAuthorizationAlsContext } from '../../tool/index.js';
import { BaseContext, Next } from 'koa';
/**
 * If authorization field is in the header
 * Places in ALS
 * Lack of authortization header: public API endpoints
 * @param {BaseContext &  TAlsServerContext<TContext>} ctx
 * @param {Next} next
 */
export const KoaAuthorizationTokenMiddleware = async <TContext extends TAuthorizationAlsContext>(
    ctx: BaseContext & TAlsServerContext<TContext>,
    next: Next,
): Promise<void> => {
    const authorizationToken = ctx.get(AUTHORIZATION_TOKEN_HEADER);

    const storage = ctx.als?.storage || ({} as TContext);
    storage.authorizationToken = authorizationToken;

    await ctx.als!.run(storage, next);
};
