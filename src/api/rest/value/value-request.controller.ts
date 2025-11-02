import { JsonController, HttpCode, Post } from 'routing-controllers';
import { toValueRequestResponse, ValueRequestResponse } from './response/value-request.response.js';
import { TypedBody } from '#app/shared/body-parse/index.js';
import { ValueRequestInput } from './request/value-request.input.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';
import { AccountValueReportService } from '#app/service/account.value-report.service.js';

@JsonController('/api/v1/value')
export class ValueRequestController {
    /**
     * @swagger
     * /api/v1/value:
     *   post:
     *     summary: Process Value Request
     *     description: Processes a value request based on the provided input and returns the computed result.
     *     operationId: process-value-request
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ValueRequestInput'
     *     responses:
     *       '200':
     *         description: Successful response with the computed value
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ValueRequestResponse'
     *       '400':
     *         description: Bad Request - Invalid input provided
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *       '500':
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *     security:
     *       - bearerAuth: []
     */
    @AuthorizedUser([UserRole.ADMIN])
    @HttpCode(200)
    @Post()
    async request(
        @TypedBody({ required: true, typeSchema: ValueRequestInput })
        input: ValueRequestInput,
    ): Promise<ValueRequestResponse> {
        const getValueReport = new AccountValueReportService();

        const result = await getValueReport.run(input);

        return toValueRequestResponse(result);
    }
}
