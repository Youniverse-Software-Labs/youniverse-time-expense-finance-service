import { JsonController, Post, HttpCode } from 'routing-controllers';
import { AccountResponse, toAccountResponse } from './response/account.response.js';
import { dataSource } from '#app/configs/typeorm.config.js';
import { AccountRepository } from '#app/modules/account/account.repository.js';
import { AccountCreateInput } from './request/account.create.input.js';
import { TypedBody } from '#app/shared/body-parse/index.js';
import { UserRole } from '#app/shared/authorization/tool/index.js';
import { AuthorizedUser } from '#app/shared/authorization/plugins/koa/index.js';

@JsonController('/api/v1/accounts')
export class AccountCreateController {
    /**
     * @swagger
     * /api/v1/accounts:
     *   post:
     *     summary: Create a new Account
     *     description: Create a new Account using the provided input data.
     *     operationId: create-account
     *     requestBody:
     *       description: Input data for the account
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/AccountCreateInput'
     *     responses:
     *       '200':
     *         description: Successful response with the created Account
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/AccountResponse'
     *       '400':
     *         description: Invalid input data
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
    async create(
        @TypedBody({ required: true, typeSchema: AccountCreateInput }) input: AccountCreateInput,
    ): Promise<AccountResponse> {
        const repository = dataSource.manager.withRepository(AccountRepository);

        const entry = repository.create(input);

        const response = await repository.save(entry);

        return toAccountResponse(response);
    }
}
