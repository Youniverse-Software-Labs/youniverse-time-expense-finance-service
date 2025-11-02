import { JsonController, Delete, HttpCode, Param } from 'routing-controllers';
import { AccountResponse, toAccountResponse } from './response/account.response.js';
import { dataSource } from '#app/configs/typeorm.config.js';
import { AccountRepository } from '#app/modules/account/account.repository.js';
import { RoutingControllersError } from '#app/shared/error/plugins/routing-controllers/index.js';
import { CommonError } from '#app/shared/error/index.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';

@JsonController('/api/v1/accounts')
export class AccountDeleteController {
    /**
     * @swagger
     * /api/v1/accounts/{id}:
     *   delete:
     *     summary: Delete one Account
     *     description: Delete one Account by its PK.
     *     operationId: delete-account
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         description: The PK of the account.
     *         schema:
     *           type: string
     *     responses:
     *       '200':
     *         description: Successful response with the Account
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/AccountResponse'
     *       '404':
     *           $ref: '#/components/responses/ServerError'
     *       '500':
     *           $ref: '#/components/responses/ServerError'
     *     security:
     *       - bearerAuth: []
     */
    @AuthorizedUser([UserRole.ADMIN])
    @HttpCode(200)
    @Delete('/:id')
    async delete(@Param('id') accountId: string): Promise<AccountResponse> {
        const repository = dataSource.manager.withRepository(AccountRepository);

        const existing = await repository.findOne({ where: { id: Number(accountId) } });

        if (!existing)
            throw new RoutingControllersError(CommonError.NOT_FOUND, {
                resource: `Account ${accountId}`,
            });

        await repository.remove(existing);
        return toAccountResponse(existing);
    }
}
