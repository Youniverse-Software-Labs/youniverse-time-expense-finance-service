import { UpdateCategoryResponse } from '#app/modules/categorizer/categorizer.js';
import { type Static, Type } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';

export const AccountTransactionRefreshResponse = Type.Object(
    {
        updatedTransactionCount: Type.Number(),
        durationInMilliSeconds: Type.Number(),
        uncategorizedTransactionCount: Type.Number(),
        valueUncategorized: Type.String(),
    },
    { additionalProperties: false },
);
export type AccountTransactionRefreshResponse = Static<typeof AccountTransactionRefreshResponse>;

export const toAccountTransactionRefreshResponse = (input: UpdateCategoryResponse) =>
    Value.Convert(AccountTransactionRefreshResponse, {
        updatedTransactionCount: input.updatedTransactionCount,
        durationInMilliSeconds: input.durationInMilliSeconds,
        uncategorizedTransactionCount: input.uncategorizedTransactionCount,
        valueUncategorized: input.valueUncategorized,
    }) as AccountTransactionRefreshResponse;
