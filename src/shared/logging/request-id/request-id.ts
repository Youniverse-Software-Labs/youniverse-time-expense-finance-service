import { randomUUID } from 'node:crypto';
import { TRequestIdAlsContext } from './request-id.types.js';
import { getAsyncLocalStorage } from '#app/shared/async-local-storage/index.js';

/**
 * This class is responsible for generating a new request id.
 */
export class RequestId {
    private requestId = '';

    constructor(inputRequestId?: string | null) {
        this.setRequestId(inputRequestId);
    }
    /**
     * Generated id within the instance.
     */
    get value(): string {
        return this.requestId;
    }

    private setRequestId(inputRequestId?: string | null) {
        this.requestId = inputRequestId ?? randomUUID();
    }
}

/**
 * @returns {string} when store found in the context
 * @returns {undefined} when store is not found execution happens on the main thread.
 * is not used with `useAsyncLocalStorage`.
 */
export function getRequestId<TAlsContext extends TRequestIdAlsContext = TRequestIdAlsContext>():
    | string
    | undefined {
    const storage = getAsyncLocalStorage<TAlsContext>().storage;
    return storage?.requestId;
}
