import { BaseEntity, Entity, PrimaryColumn, ManyToOne, JoinColumn, Relation } from 'typeorm';
import { AccountDao } from '../account/account.dao.js';
import { TransactionDao } from '../transaction/transaction.dao.js';

@Entity({ name: 'account_transactions' })
export class AccountTransactionDao extends BaseEntity {
    @PrimaryColumn({ type: 'int' })
    accountId: number;

    @PrimaryColumn({ type: 'int' })
    transactionId: number;

    @JoinColumn({ name: 'account_id' })
    @ManyToOne(() => AccountDao, account => account.accountTransactions, { onDelete: 'CASCADE' })
    account: Relation<AccountDao>;

    @JoinColumn({ name: 'transaction_id' })
    @ManyToOne(() => TransactionDao, transaction => transaction.accountTransactions, {
        onDelete: 'CASCADE',
    })
    transaction: Relation<TransactionDao>;
}
