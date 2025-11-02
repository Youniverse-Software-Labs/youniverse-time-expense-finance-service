import { createParamDecorator } from 'routing-controllers';
import { type TSchema } from '@sinclair/typebox';
import { TypeCompiler } from '@sinclair/typebox/compiler';
import { Value } from '@sinclair/typebox/value';
import { BodyParseError } from './body-parse.error.js';
import { RoutingControllersError } from '../error/plugins/routing-controllers/index.js';

export function TypedBody(options: { required?: boolean; typeSchema: TSchema }) {
    return createParamDecorator({
        required: options && options.required,
        value: action => {
            const rawRequestBody = action.request.body;
            const typeCompiler = TypeCompiler.Compile(options.typeSchema);
            const isCompilationSuccess = typeCompiler.Check(rawRequestBody);
            if (!isCompilationSuccess) {
                const compilationErrors = typeCompiler.Errors(rawRequestBody);
                throw new RoutingControllersError(BodyParseError.REQUEST_BODY_PARSE_ERROR, {
                    ...[...compilationErrors],
                });
            }
            return Value.Default(
                options.typeSchema,
                Value.Cast(options.typeSchema, rawRequestBody),
            );
        },
    });
}
