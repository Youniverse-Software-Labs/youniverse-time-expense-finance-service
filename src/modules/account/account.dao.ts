import {
    BaseEntity,
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    Relation,
    OneToMany,
} from 'typeorm';
import { AccountTransactionDao } from '../account-transaction/account-transaction.js';

@Entity({ name: 'accounts' })
export class AccountDao extends BaseEntity {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @OneToMany(() => AccountTransactionDao, accountTransaction => accountTransaction.account, {
        cascade: ['soft-remove', 'remove', 'recover'],
    })
    accountTransactions?: Relation<AccountTransactionDao>[];

    @Column({ type: 'varchar', length: 255, nullable: false })
    name: string;

    @Column({ type: 'text', nullable: true })
    keywords?: string;

    @Column({ type: 'text', nullable: true })
    formula?: string;

    @ManyToOne(() => AccountDao, account => account.children, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'parent_id' })
    parent?: Relation<AccountDao>;

    @Column({ type: 'int', nullable: true })
    parentId?: number;

    children?: Relation<AccountDao[]>;
}
