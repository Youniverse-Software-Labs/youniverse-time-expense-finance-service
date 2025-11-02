import { ValueResponse } from '#app/service/account.value-report.service.js';
import { type Static, Type } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';

export const ValueRequestResponse = Type.Object(
    {
        value: Type.Number(),
        parts: Type.Number(),
    },
    { additionalProperties: false },
);
export type ValueRequestResponse = Static<typeof ValueRequestResponse>;

export const toValueRequestResponse = (input: ValueResponse) =>
    Value.Convert(ValueRequestResponse, {
        value: input.value,
        parts: input.parts,
    }) as ValueRequestResponse;
