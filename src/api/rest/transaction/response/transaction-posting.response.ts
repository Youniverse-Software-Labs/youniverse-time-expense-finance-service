import { PostingLine } from '#app/modules/transaction/transaction.types.js';
import { type Static, Type } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';

export const TransactionPotinglineResponse = Type.Object(
    {
        date: Type.Array(Type.Number()),
        entryType: Type.String(),
        id: Type.Number(),
        name: Type.String(),
        value: Type.Number(),
        modified: Type.String(),
        description: Type.String(),
        postingId: Type.Number(),
        receiver1: Type.String(),
        receiver2: Type.String(),
    },
    { additionalProperties: false },
);
export type TransactionPotinglineResponse = Static<typeof TransactionPotinglineResponse>;

export const toTransactionPotinglineResponse = (input: PostingLine) =>
    Value.Convert(TransactionPotinglineResponse, {
        date: input.date,
        entryType: input.entryType,
        id: input.id,
        name: input.name,
        value: input.value,
        modified: input.modified,
        description: input.description,
        postingId: input.postingId,
        receiver1: input.receiver1,
        receiver2: input.receiver2,
    }) as TransactionPotinglineResponse;
