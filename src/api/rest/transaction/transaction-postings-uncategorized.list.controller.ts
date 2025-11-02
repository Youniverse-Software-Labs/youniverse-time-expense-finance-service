import { JsonController, HttpCode, Get } from 'routing-controllers';
import { dataSource } from '#app/configs/typeorm.config.js';
import {
    toTransactionPotinglineResponse,
    TransactionPotinglineResponse,
} from './response/transaction-posting.response.js';
import { TransactionDao } from '#app/modules/transaction/transaction.dao.js';
import { TransactionProcessor } from '#app/modules/transaction/transaction.types.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';
import { TransactionRepository } from '#app/modules/transaction/transaction.repository.js';
import { AccountTransactionRepository } from '#app/modules/account-transaction/account-transaction.repository.js';

@JsonController('/api/v1/transactions/postings')
export class TransactionPotinglinesUncategorizedListController {
    /**
     * @swagger
     * /api/v1/transactions/postings/uncategorized:
     *   get:
     *     summary: List Uncategorized Transaction Posting Lines
     *     description: Retrieves a list of uncategorized transaction posting lines, which are transactions not yet associated with any account.
     *     operationId: list-uncategorized-transaction-postinglines
     *     responses:
     *       '200':
     *         description: Successful response with a list of uncategorized transaction posting lines
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/TransactionPotinglineResponse'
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
    @Get('/uncategorized')
    async list(): Promise<TransactionPotinglineResponse[]> {
        const uncategorized = await dataSource.manager
            .withRepository(TransactionRepository)
            .createQueryBuilder('transaction')
            .leftJoin(
                AccountTransactionRepository.metadata.name,
                'account_transaction',
                'transaction.id = account_transaction.transaction_id',
            )
            .where('account_transaction.transaction_id IS NULL')
            .orderBy('transaction.betrag', 'ASC')
            .getMany();

        const processor = new TransactionProcessor();

        const postinglines = uncategorized.map(transaction => processor.toPostingLine(transaction));

        return postinglines.map(toTransactionPotinglineResponse);
    }
}
