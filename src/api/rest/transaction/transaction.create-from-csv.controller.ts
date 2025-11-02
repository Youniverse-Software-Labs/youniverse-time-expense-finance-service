import { JsonController, Post, HttpCode, Ctx } from 'routing-controllers';
import { Context } from 'koa';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';
import { TransactionCreateFromCsvService } from '#app/service/transaction.create.from-csv.service.js';

@JsonController('/api/v1/transactions')
export class TransactionCreateFromController {
    /**
     * @swagger
     * /api/v1/transactions/csv:
     *   post:
     *     summary: Upload Transaction Data from CSV
     *     description: Allows an admin to upload transaction data from a CSV file. The data is parsed and stored in the database.
     *     operationId: upload-transaction-data
     *     requestBody:
     *       description: CSV file containing transaction data to be processed and stored.
     *       required: true
     *       content:
     *         multipart/form-data:
     *           schema:
     *             type: object
     *             properties:
     *               file:
     *                 type: string
     *                 format: binary
     *     responses:
     *       '200':
     *         description: File uploaded and processed successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: string
     *               example: File uploaded and processed successfully.
     *       '400':
     *         description: Invalid file format or CSV data
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *       '404':
     *         description: No file found in the request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *       '500':
     *         description: Internal server error during file processing
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *     security:
     *       - bearerAuth: []
     */
    @HttpCode(200)
    @Post('/csv')
    async upload(@Ctx() ctx: Context): Promise<string> {
        const createFromCsv = new TransactionCreateFromCsvService();
        await createFromCsv.run(ctx);
        return 'File uploaded and processed successfully.';
    }
}
