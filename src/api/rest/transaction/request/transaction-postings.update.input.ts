import { type Static, Type } from '@sinclair/typebox';

export const TransactionPotingsUpdateInput = Type.Object(
    {
        mappingArray: Type.Array(Type.Tuple([Type.Number(), Type.Number()])),
    },
    { additionalProperties: false },
);
export type TransactionPotingsUpdateInput = Static<typeof TransactionPotingsUpdateInput>;
