import { AbstractService } from '#app/shared/abstract.service.js';
import { getLogger } from '#app/shared/logging/index.js';
import { TransactionRepository } from '#app/modules/transaction/transaction.repository.js';
import { AccountRepository } from '#app/modules/account/account.repository.js';
import { AccountDao } from '#app/modules/account/account.dao.js';
import { IsNull, Not } from 'typeorm';
import { AccountTransactionRepository } from '#app/modules/account-transaction/account-transaction.repository.js';
import Big from 'big.js';

export type UpdateCategoryResponse = {
    updatedTransactionCount: number;
    durationInMilliSeconds: number;
    uncategorizedTransactionCount: number;
    valueUncategorized: string;
};

export class AccountUpdateCategoryService extends AbstractService<number, UpdateCategoryResponse> {
    protected async runInTransaction(
        startTime: number = Date.now(),
    ): Promise<UpdateCategoryResponse> {
        this.l.info('receive');

        const transactions = await this.transactionRepository
            .createQueryBuilder('transaction')
            .leftJoin(
                AccountTransactionRepository.metadata.name,
                'account_transaction',
                'transaction.id = account_transaction.transaction_id',
            )
            .where('account_transaction.transaction_id IS NULL')
            .orderBy('transaction.betrag', 'ASC')
            .getMany();

        const mappings = new Map<number, number>();
        for (const transaction of transactions) {
            const matchedCategories = await this.checkNameInKeywords(
                transaction.verwendungszweck +
                    ' ' +
                    transaction.empfaenger1 +
                    ' ' +
                    transaction.empfaenger2,
            );
            if (matchedCategories.length > 0) {
                mappings.set(transaction.id!, matchedCategories[0].id);
            }
        }

        console.log('found matches: ' + mappings.size);

        for (const [transactionId, accountId] of mappings) {
            await this.accountTransactionRepository
                .createQueryBuilder()
                .insert()
                .into(this.accountTransactionRepository.metadata.name)
                .values({ account_id: accountId, transaction_id: transactionId })
                .orIgnore()
                .execute();
        }
        let valueUncategorized = new Big(0);
        for (const transaction of transactions) {
            if (mappings.has(transaction.id!)) continue;
            valueUncategorized = valueUncategorized.add(transaction.betrag);
        }
        const duration = Date.now() - startTime;

        const response = {
            updatedTransactionCount: mappings.size,
            durationInMilliSeconds: duration,
            uncategorizedTransactionCount: transactions.length - mappings.size,
            valueUncategorized: valueUncategorized.toString(),
        };

        this.l.child({ ctx: { response } }).info('success');

        return response;
    }

    private async checkNameInKeywords(name: string): Promise<AccountDao[]> {
        const result = await this.accountRepository.find({
            where: { keywords: Not(IsNull()) },
        });

        // Convert the provided name to lowercase for case-insensitive comparison
        const lowerCaseName = name.toLowerCase();

        // Filter categories where any keyword is contained within the name
        const matchedCategories = result.filter((row: AccountDao) => {
            const keywordsArray = row.keywords
                ?.split(',')
                .map(keyword => keyword.trim().toLowerCase())
                .filter(keyword => keyword.length > 0);

            return keywordsArray?.some(keyword => lowerCaseName.includes(keyword));
        });

        return matchedCategories;
    }

    private get accountRepository(): typeof AccountRepository {
        return this.manager!.withRepository(AccountRepository);
    }

    private get transactionRepository(): typeof TransactionRepository {
        return this.manager!.withRepository(TransactionRepository);
    }

    private get accountTransactionRepository(): typeof AccountTransactionRepository {
        return this.manager!.withRepository(AccountTransactionRepository);
    }

    private get l() {
        return getLogger().child({
            cls: 'AccountUpdateCategoryService',
        });
    }
}
