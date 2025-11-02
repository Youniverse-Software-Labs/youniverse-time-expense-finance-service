import { Hierarchy } from '#app/modules/hierarchy/tree.js';
import { type Static, Type } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';

export const AccountHierarchyResponse = Type.Object(
    {
        id: Type.Number(),
        name: Type.String(),
        isOpen: Type.Boolean(),
        keywords: Type.Optional(Type.String()),
        values: Type.Array(Type.Number()),
        level: Type.Number(),
        parentId: Type.Optional(Type.Number()),
        formula: Type.Optional(Type.Number()),
    },
    { additionalProperties: false },
);
export type AccountHierarchyResponse = Static<typeof AccountHierarchyResponse>;

export const toAccountHierarchyResponse = (input: Hierarchy) =>
    Value.Convert(AccountHierarchyResponse, {
        id: input.id,
        name: input.name,
        isOpen: input.isOpen,
        keywords: input.keywords,
        values: input.values,
        level: input.level,
        parentId: input.parentId,
        formula: input.formula,
    }) as AccountHierarchyResponse;
