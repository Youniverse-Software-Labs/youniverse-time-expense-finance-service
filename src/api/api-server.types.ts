import { DefaultContext } from 'koa';
import {
    TAuthorizationAlsContext,
    TAuthorizationServerontext,
} from '#app/shared/authorization/tool/index.js';
import { TAlsServerContext } from '#app/shared/async-local-storage/index.js';
import { TRequestIdAlsContext } from '#app/shared/logging/index.js';

/**
 * Set up Als stored values
 * managed by separate packages
 */
type TAsyncLocalStorage = TAuthorizationAlsContext & TRequestIdAlsContext;

export type ApplicationContext = TAlsServerContext<TAsyncLocalStorage> &
    DefaultContext &
    TAuthorizationServerontext;
