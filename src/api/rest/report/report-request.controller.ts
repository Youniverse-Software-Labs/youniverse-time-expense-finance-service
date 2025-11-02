import { JsonController, HttpCode, Post } from 'routing-controllers';
import {
    toReportRequestResponse,
    ReportRequestResponse,
} from './response/report-request.response.js';
import { TypedBody } from '#app/shared/body-parse/index.js';
import { ReportRequestInput } from './request/report-request.input.js';
import ValueEngine from '#app/modules/values/valueengine.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';
import { AccountGenerateReportService } from '#app/service/account.generate-report.service.js';

@JsonController('/api/v1/report')
export class ReportRequestController {
    /**
     * @swagger
     * /api/v1/report:
     *   post:
     *     summary: Generate Value Report
     *     description: Generates a detailed value report based on the provided input parameters.
     *     operationId: generate-value-report
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ReportRequestInput'
     *     responses:
     *       '200':
     *         description: Successful response with the generated report details
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ReportRequestResponse'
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
        @TypedBody({ required: true, typeSchema: ReportRequestInput })
        input: ReportRequestInput,
    ): Promise<ReportRequestResponse> {
        const generateReport = new AccountGenerateReportService();
        const { res, columnHeaders } = await generateReport.run(input);
        const result = {
            startDate: input.startDate,
            endDate: input.endDate,
            columnHeaders: columnHeaders,
            categories: res,
        };

        return toReportRequestResponse(result);
    }
}
