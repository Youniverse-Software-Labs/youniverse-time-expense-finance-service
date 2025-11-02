import { type Static, Type } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';
import { AccountTransactionDao } from '#app/modules/account-transaction/account-transaction.js';

export const AccountTransactionResponse = Type.Object(
    {
        accountId: Type.Number(),
        transactionId: Type.Number(),
    },
    { additionalProperties: false },
);
export type AccountTransactionResponse = Static<typeof AccountTransactionResponse>;

export const toAccountTransactionResponse = (accountTransaction: AccountTransactionDao) =>
    Value.Convert(AccountTransactionResponse, {
        accountId: accountTransaction.accountId,
        transactionId: accountTransaction.transactionId,
    }) as AccountTransactionResponse;
