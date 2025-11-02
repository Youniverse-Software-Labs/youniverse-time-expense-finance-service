import { type Static, Type } from '@sinclair/typebox';

export const AccountCreateInput = Type.Object(
    {
        name: Type.String(),
        keywords: Type.String(),
        parentId: Type.Optional(Type.Number()),
    },
    { additionalProperties: false },
);

export type AccountCreateInput = Static<typeof AccountCreateInput>;
