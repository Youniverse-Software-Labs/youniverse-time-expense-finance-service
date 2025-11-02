import { type Static, Type } from '@sinclair/typebox';

export const ReportRequestInput = Type.Object(
    {
        startDate: Type.String(),
        endDate: Type.String(),
    },
    { additionalProperties: false },
);
export type ReportRequestInput = Static<typeof ReportRequestInput>;
