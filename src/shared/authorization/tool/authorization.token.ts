import { getAsyncLocalStorage } from '#app/shared/async-local-storage/index.js';
import { TAuthorizationAlsContext } from './authorization.types.js';

/**
 * @returns {string} when at an authorized api
 * @returns {undefined} when at public api
 */
export function getAuthorizationToken<
    TAlsContext extends TAuthorizationAlsContext = TAuthorizationAlsContext,
>(): string | null | undefined {
    const storage = getAsyncLocalStorage<TAlsContext>().storage;
    return storage?.authorizationToken;
}
