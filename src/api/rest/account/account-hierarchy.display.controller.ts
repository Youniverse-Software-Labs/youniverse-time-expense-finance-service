import { JsonController, HttpCode, Get } from 'routing-controllers';
import { dataSource } from '#app/configs/typeorm.config.js';
import { Hierarchy } from '#app/modules/hierarchy/tree.js';
import { AccountRepository } from '#app/modules/account/account.repository.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';
import { TransactionRepository } from '#app/modules/transaction/transaction.repository.js';
import { AccountTransactionRepository } from '#app/modules/account-transaction/account-transaction.repository.js';

@JsonController('/api/v1/accounts/display')
export class AccountHierarchyDisplayController {
    /**
     * @swagger
     * /api/v1/accounts/display:
     *   get:
     *     summary: Display Account Hierarchy with Uncategorized Transactions
     *     description: Retrieve and display the account hierarchy along with uncategorized transactions in an HTML format.
     *     operationId: display-account-hierarchy
     *     responses:
     *       '200':
     *         description: Successful response displaying the account hierarchy and uncategorized transactions
     *         content:
     *           text/html:
     *             schema:
     *               type: string
     *               example: "<html><body>Uncategorized transaction count: ...</body></html>"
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
    @Get()
    async display(): Promise<string> {
        return dataSource.transaction(async em => {
            const uncategorized = await em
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

            const count = uncategorized.length;
            const accounts = await em.withRepository(AccountRepository).getWithHierarchy();

            const hierarchy = Hierarchy.fromTable(accounts);
            let hierarchyDisplay = `Uncategorized transaction count: ${count}<br><br>`;
            for (const root of hierarchy) {
                hierarchyDisplay +=
                    root.display().replace(/\n/g, '<br>').replace(/ /g, '&nbsp;') + '<br>';
            }
            hierarchyDisplay += '<br><br>';
            for (const transaction of uncategorized) {
                hierarchyDisplay +=
                    transaction.id +
                    '| ' +
                    transaction.betrag +
                    ' ' +
                    transaction.verwendungszweck +
                    '<br>';
            }

            return hierarchyDisplay;
        });
    }
}
