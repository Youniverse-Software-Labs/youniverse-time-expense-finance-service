import { AccountDao } from '#app/modules/account/account.dao.js';
import { type Static, Type } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';
import {
    AccountTransactionResponse,
    toAccountTransactionResponse,
} from '../../account-transaction/response/account-transaction.response.js';

export const AccountResponse = Type.Object(
    {
        id: Type.Number(),
        accountTransactions: Type.Optional(Type.Array(AccountTransactionResponse)),
        name: Type.String(),
        keywords: Type.Optional(Type.String()),
        formula: Type.Optional(Type.String()),
        parentId: Type.Optional(Type.Number()),
    },
    { additionalProperties: false },
);
export type AccountResponse = Static<typeof AccountResponse>;

export const toAccountResponse = (account: AccountDao) =>
    Value.Convert(AccountResponse, {
        id: account.id,
        accountTransactions: account.accountTransactions?.map(toAccountTransactionResponse),
        name: account.name,
        keywords: account.keywords,
        formula: account.formula,
        parentId: account.parentId,
    }) as AccountResponse;
