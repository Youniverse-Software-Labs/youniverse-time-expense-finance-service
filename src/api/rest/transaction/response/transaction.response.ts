import { TransactionDao } from '#app/modules/transaction/transaction.dao.js';
import { type Static, Type } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';
import {
    AccountTransactionResponse,
    toAccountTransactionResponse,
} from '../../account-transaction/response/account-transaction.response.js';

export const TransactionResponse = Type.Object(
    {
        id: Type.Number(),
        accountTransactions: Type.Optional(Type.Array(AccountTransactionResponse)),
        kontonummer: Type.String(),
        buchungsdatum: Type.Date(),
        valuta: Type.Date(),
        empfaenger1: Type.String(),
        empfaenger2: Type.Optional(Type.String()),
        verwendungszweck: Type.String(),
        betrag: Type.Number(),
        waehrung: Type.String(),
    },
    { additionalProperties: false },
);
export type TransactionResponse = Static<typeof TransactionResponse>;

export const toTransactionResponse = (transaction: TransactionDao) =>
    Value.Convert(TransactionResponse, {
        id: transaction.id,
        accountTransactions: transaction.accountTransactions?.map(toAccountTransactionResponse),
        kontonummer: transaction.kontonummer,
        buchungsdatum: transaction.buchungsdatum,
        valuta: transaction.valuta,
        empfaenger1: transaction.empfaenger1,
        empfaenger2: transaction.empfaenger2,
        verwendungszweck: transaction.verwendungszweck,
        betrag: transaction.betrag,
        waehrung: transaction.waehrung,
    }) as TransactionDao;
