import { HttpCode, JsonController, Post } from 'routing-controllers';
import { dataSource } from '#app/configs/typeorm.config.js';
import { TransactionRepository } from '#app/modules/transaction/transaction.repository.js';
import {
    toTransactionPotinglineResponse,
    TransactionPotinglineResponse,
} from './response/transaction-posting.response.js';
import { TypedBody } from '#app/shared/body-parse/index.js';
import { TransactionPostingsSearchInput } from './request/transaction-postings.search.input.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';

@JsonController('/api/v1/transactions/postings')
export class TransactionPotinglinesSearchontroller {
    /**
     * @swagger
     * /api/v1/transactions/postings/search:
     *   post:
     *     summary: Search Transaction Posting Lines
     *     description: Allows searching for transaction posting lines based on various criteria provided in the search input.
     *     operationId: search-transaction-postinglines
     *     requestBody:
     *       description: Criteria for searching transaction posting lines.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/TransactionPotingsSearchInput'
     *     responses:
     *       '200':
     *         description: Successful response with a list of matching transaction posting lines
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/TransactionPotinglineResponse'
     *       '400':
     *         description: Invalid input data
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *       '404':
     *         description: No matching transactions found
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
    @Post('/search')
    async search(
        @TypedBody({ required: true, typeSchema: TransactionPostingsSearchInput })
        input: TransactionPostingsSearchInput,
    ): Promise<TransactionPotinglineResponse[]> {
        const postinglines = await dataSource
            .manager!.withRepository(TransactionRepository)
            .searchTransactions(input);

        if (postinglines === undefined) return [];
        return postinglines.map(toTransactionPotinglineResponse);
    }
}
