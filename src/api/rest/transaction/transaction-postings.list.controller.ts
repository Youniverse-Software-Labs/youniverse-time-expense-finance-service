import { JsonController, HttpCode, Get, Param } from 'routing-controllers';
import { dataSource } from '#app/configs/typeorm.config.js';
import {
    toTransactionPotinglineResponse,
    TransactionPotinglineResponse,
} from './response/transaction-posting.response.js';
import { TransactionDao } from '#app/modules/transaction/transaction.dao.js';
import { TransactionProcessor } from '#app/modules/transaction/transaction.types.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';

@JsonController('/api/v1/transactions/postings')
export class TransactionPotinglinesListController {
    /**
     * @swagger
     * /api/v1/transactions/postings/{accountId}/{year}/{month}:
     *   get:
     *     summary: List Transaction Posting Lines by Account and Date
     *     description: Retrieves a list of transaction posting lines for a specified account and month-year combination. This includes transactions for the account and its subaccounts.
     *     operationId: list-transaction-postinglines
     *     parameters:
     *       - in: path
     *         name: accountId
     *         required: true
     *         description: The ID of the account to retrieve transactions for.
     *         schema:
     *           type: string
     *       - in: path
     *         name: year
     *         required: true
     *         description: The year of the transactions to retrieve.
     *         schema:
     *           type: string
     *       - in: path
     *         name: month
     *         required: true
     *         description: The month of the transactions to retrieve.
     *         schema:
     *           type: string
     *     responses:
     *       '200':
     *         description: Successful response with a list of transaction posting lines
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/TransactionPotinglineResponse'
     *       '404':
     *         description: Account not found or no transactions for the specified date
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *       '500':
     *         description: Internal server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *     security:
     *       - bearerAuth: []
     */
    @AuthorizedUser([UserRole.ADMIN])
    @HttpCode(200)
    @Get('/:accountId/:year/:month')
    async list(
        @Param('accountId') accountId: string,
        @Param('year') year: string,
        @Param('month') month: string,
    ): Promise<TransactionPotinglineResponse[]> {
        const formattedMonth = month.length === 1 ? `0${month}` : month;

        const request = {
            accountId: parseInt(accountId, 10),
            month: formattedMonth,
            year,
        };
        const result = await dataSource.query(
            `WITH RECURSIVE AccountHierarchy AS (
                -- Start with the given account
                SELECT id
                FROM accounts
                WHERE id = $1  -- $1 is the account ID passed as a parameter

                UNION ALL

                -- Recursively find all subaccounts
                SELECT a.id
                FROM accounts a
                        JOIN AccountHierarchy ah ON a.parent_id = ah.id
            )
            SELECT
                transactions.*
            FROM
                AccountHierarchy
                    JOIN
                account_transactions ON account_transactions.account_id = AccountHierarchy.id
                    JOIN
                transactions ON account_transactions.transaction_id = transactions.id
            WHERE
                    TO_CHAR(transactions.buchungsdatum, 'YYYY-MM') = $2;  -- $2 is the date parameter`,
            [request.accountId, request.year + '-' + request.month],
        );
        const transactions = result.rows as TransactionDao[];
        const processor = new TransactionProcessor();
        const postinglines = transactions.map(transaction => processor.toPostingLine(transaction));

        return postinglines.map(toTransactionPotinglineResponse);
    }
}
