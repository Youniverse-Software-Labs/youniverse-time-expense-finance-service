import { type Static, Type } from '@sinclair/typebox';

export const ValueRequestInput = Type.Object(
    {
        accountId: Type.Number(),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
    },
    { additionalProperties: false },
);
export type ValueRequestInput = Static<typeof ValueRequestInput>;
