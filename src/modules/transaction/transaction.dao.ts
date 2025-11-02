import { BaseEntity, Entity, PrimaryGeneratedColumn, Column, OneToMany, Relation } from 'typeorm';
import { AccountTransactionDao } from '../account-transaction/account-transaction.js';

@Entity({ name: 'transactions' })
export class TransactionDao extends BaseEntity {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @OneToMany(() => AccountTransactionDao, accountTransaction => accountTransaction.transaction, {
        cascade: ['soft-remove', 'remove', 'recover'],
    })
    accountTransactions?: Relation<AccountTransactionDao>[];

    @Column({ type: 'varchar', length: 50, nullable: true })
    kontonummer: string;

    @Column({ type: 'date', nullable: false })
    buchungsdatum: Date;

    @Column({ type: 'date', nullable: false })
    valuta: Date;

    @Column({ type: 'varchar', length: 255, nullable: false })
    empfaenger1: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    empfaenger2?: string;

    @Column({ type: 'varchar', length: 2048, nullable: false })
    verwendungszweck: string;

    @Column({ type: 'numeric', nullable: false })
    betrag: number;

    @Column({ type: 'varchar', length: 10, nullable: false })
    waehrung: string;
}
