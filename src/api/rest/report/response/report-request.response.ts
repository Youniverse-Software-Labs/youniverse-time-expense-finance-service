import { type Static, Type } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';
import { AccountHierarchyResponse } from '../../account/response/account-hierarchy.response.js';
import { Hierarchy } from '#app/modules/hierarchy/tree.js';

export const ReportRequestResponse = Type.Object(
    {
        startDate: Type.String(),
        endDate: Type.String(),
        columnHeaders: Type.Array(Type.String()),
        categories: Type.Array(AccountHierarchyResponse),
    },
    { additionalProperties: false },
);
export type ReportRequestResponse = Static<typeof ReportRequestResponse>;

export const toReportRequestResponse = (input: {
    startDate: string;
    endDate: string;
    columnHeaders: string[];
    categories: Hierarchy[];
}) =>
    Value.Convert(ReportRequestResponse, {
        startDate: input.startDate,
        endDate: input.endDate,
        columnHeaders: input.columnHeaders,
        categories: input.categories,
    }) as ReportRequestResponse;
