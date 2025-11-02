import { TransactionDao } from '#app/modules/transaction/transaction.dao.js';
import Big from 'big.js';

export interface Transaction {
    id?: number | null;
    kontonummer: string;
    buchungsdatum: string;
    valuta: string;
    empfaenger1: string;
    empfaenger2: string;
    verwendungszweck: string;
    betrag: Big;
    betragFormatted: string;
    waehrung: string;
}

export interface PostingLine {
    date: number[];
    entryType: string;
    id: number;
    name: string;
    value: number;
    modified: string;
    description: string;
    postingId: number;
    receiver1: string;
    receiver2: string | undefined;
}

export class TransactionProcessor {
    // Method to convert a transaction to a PostingLine object
    toPostingLine(transaction: TransactionDao): PostingLine {
        return {
            date: this.parseDate(transaction.buchungsdatum.toString()),
            entryType: 'transaction',
            id: transaction.id!, // Assuming id is always present
            name: transaction.kontonummer,
            value: parseFloat(transaction.betrag.toString()) * 100, // Convert to integer cents
            modified: new Date().toISOString(),
            description: transaction.verwendungszweck,
            postingId: transaction.id!,
            receiver1: transaction.empfaenger1,
            receiver2: transaction.empfaenger2,
        };
    }

    parseDate(dateString: string): number[] {
        const date = new Date(dateString);
        return [date.getFullYear(), date.getMonth(), date.getDate()];
    }
}
