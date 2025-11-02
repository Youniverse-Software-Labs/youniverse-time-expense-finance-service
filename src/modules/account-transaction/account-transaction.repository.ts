import { dataSource } from '#app/configs/index.js';
import { AccountTransactionDao } from './account-transaction.js';

export const AccountTransactionRepository = dataSource
    .getRepository(AccountTransactionDao)
    .extend({});
