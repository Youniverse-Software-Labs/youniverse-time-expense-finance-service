import { JsonController, Post, HttpCode } from 'routing-controllers';
import {
    toAccountTransactionRefreshResponse,
    AccountTransactionRefreshResponse,
} from './response/account-transaction.refresh.response.js';
import { AccountUpdateCategoryService } from '#app/service/account.update-category.service.js';

@JsonController('/api/v1/account-transactions')
export class AccountTransactionRefreshController {
    /**
     * @swagger
     * /api/v1/account-transactions/refresh:
     *   post:
     *     summary: Refresh Account Transaction Categories
     *     description: Update and refresh the categories for account transactions based on predefined keywords.
     *     operationId: refresh-account-transaction-categories
     *     responses:
     *       '200':
     *         description: Successful response with the refreshed account transaction details
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/AccountTransactionRefreshResponse'
     *       '500':
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/responses/ServerError'
     *     security:
     *       - bearerAuth: []
     */
    @HttpCode(200)
    @Post('/refresh')
    async refresh(): Promise<AccountTransactionRefreshResponse> {
        const updateCategories = new AccountUpdateCategoryService();
        const response = await updateCategories.run(Date.now());
        return toAccountTransactionRefreshResponse(response);
    }
}
