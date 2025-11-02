import { JsonController, HttpCode, Get } from 'routing-controllers';
import { dataSource } from '#app/configs/typeorm.config.js';
import {
    AccountHierarchyResponse,
    toAccountHierarchyResponse,
} from './response/account-hierarchy.response.js';
import { Hierarchy } from '#app/modules/hierarchy/tree.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';
import { AccountRepository } from '#app/modules/account/account.repository.js';

@JsonController('/api/v1/accounts/hierarchies')
export class AccountHierarchyListontroller {
    /**
     * @swagger
     * /api/v1/accounts/hierarchies:
     *   get:
     *     summary: Get Account Hierarchy
     *     description: Retrieve the hierarchical structure of all accounts.
     *     operationId: list-account-hierarchy
     *     responses:
     *       '200':
     *         description: Successful response with the account hierarchy
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/AccountHierarchyResponse'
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
    async list(): Promise<AccountHierarchyResponse[]> {
        const accounts = await dataSource.manager
            .withRepository(AccountRepository)
            .getWithHierarchy();

        const hierarchy = Hierarchy.fromTable(accounts);

        //todo  store in db
        for (const hierarchy1 of hierarchy) {
            hierarchy1.isOpen = true;
        }

        return hierarchy.map(toAccountHierarchyResponse);
    }
}
