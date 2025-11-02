import { type Static, Type } from '@sinclair/typebox';

export const TransactionPostingsSearchInput = Type.Object(
    {
        startDate: Type.String(),
        endDate: Type.String(),
        searchTerm: Type.String(),
    },
    { additionalProperties: false },
);
export type TransactionPostingsSearchInput = Static<typeof TransactionPostingsSearchInput>;
