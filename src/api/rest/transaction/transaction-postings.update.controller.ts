import { JsonController, HttpCode, Post } from 'routing-controllers';
import { dataSource } from '#app/configs/typeorm.config.js';
import {
    toTransactionPotinglineResponse,
    TransactionPotinglineResponse,
} from './response/transaction-posting.response.js';
import { TransactionDao } from '#app/modules/transaction/transaction.dao.js';
import { TransactionPotingsUpdateInput } from './request/transaction-postings.update.input.js';
import { TypedBody } from '#app/shared/body-parse/body-parse.typebox-middleware.js';
import { TransactionProcessor } from '#app/modules/transaction/transaction.types.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';
import { TransactionRepository } from '#app/modules/transaction/transaction.repository.js';
import { AccountTransactionRepository } from '#app/modules/account-transaction/account-transaction.repository.js';

@JsonController('/api/v1/transactions/postings')
export class TransactionPotinglinesListController {
    /**
     * @swagger
     * /api/v1/transactions/postings:
     *   post:
     *     summary: Update Transaction Posting Lines
     *     description: Updates the transaction posting lines by mapping transactions to accounts. Prevents duplicate entries and returns a list of uncategorized transactions.
     *     operationId: update-transaction-postinglines
     *     requestBody:
     *       description: An array of key-value pairs mapping transactions to accounts.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/TransactionPotingsUpdateInput'
     *     responses:
     *       '200':
     *         description: Successful update and returns a list of uncategorized transactions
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
     *         description: No uncategorized transactions found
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
    @Post('')
    async update(
        @TypedBody({ required: true, typeSchema: TransactionPotingsUpdateInput })
        input: TransactionPotingsUpdateInput,
    ): Promise<TransactionPotinglineResponse[]> {
        return dataSource.transaction(async em => {
            // Convert the array of key-value pairs back to a Map
            const mappings: Map<number, number> = new Map<number, number>(input.mappingArray);
            for (const [transactionId, accountId] of mappings) {
                const queryText = `
                    INSERT INTO account_transactions (account_id, transaction_id)
                    VALUES ($1, $2)
                    ON CONFLICT (account_id, transaction_id) DO NOTHING; -- Prevent duplicate entries
                `;

                // Execute the insert query
                await em.query(queryText, [accountId, transactionId]);
            }

            const transactions = await em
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
            const response = transactions.map(transaction => processor.toPostingLine(transaction));
            return response.map(toTransactionPotinglineResponse);
        });
    }
}
