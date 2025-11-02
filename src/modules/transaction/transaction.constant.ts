import Big from 'big.js';
import { TransactionDao } from './transaction.dao.js';

export const CSV_TRANSACTION_PARSE_LIBRARY: Record<
    string,
    { fieldName: keyof TransactionDao; get: (value: object) => unknown }
> = {
    kontonummer: {
        fieldName: 'kontonummer',
        get: (csvRow: object) => {
            const kontonummer = 'Kontonummer' in csvRow ? csvRow.Kontonummer : undefined;
            return kontonummer;
        },
    },
    buchungsdatum: {
        fieldName: 'buchungsdatum',
        get: (csvRow: object) => {
            const buchungsdatum =
                'Buchungsdatum' in csvRow ? (csvRow.Buchungsdatum as string) : undefined;
            return buchungsdatum ? new Date(buchungsdatum) : undefined;
        },
    },
    valuta: {
        fieldName: 'valuta',
        get: (csvRow: object) => {
            const valuta = 'Valuta' in csvRow ? (csvRow.Valuta as string) : undefined;
            return valuta ? new Date(valuta) : undefined;
        },
    },
    empfaenger1: {
        fieldName: 'empfaenger1',
        get: (csvRow: object) => {
            const empfaenger1 =
                'Empfaenger 1' in csvRow ? (csvRow['Empfaenger 1'] as string) : undefined;
            return empfaenger1;
        },
    },
    empfaenger2: {
        fieldName: 'empfaenger2',
        get: (csvRow: object) => {
            const empfaenger2 =
                'Empfaenger 2' in csvRow ? (csvRow['Empfaenger 2'] as string) : undefined;
            return empfaenger2;
        },
    },
    verwendungszweck: {
        fieldName: 'verwendungszweck',
        get: (csvRow: object) => {
            const verwendungszweck =
                'Verwendungszweck' in csvRow ? (csvRow.Verwendungszweck as string) : undefined;
            return verwendungszweck;
        },
    },
    betrag: {
        fieldName: 'betrag',
        get: (csvRow: object) => {
            const betrag = 'Betrag' in csvRow ? (csvRow.Betrag as string) : undefined;
            return betrag && typeof betrag === 'string'
                ? new Big(betrag.replace(/\./g, '').replace(',', '.')).toNumber()
                : 0;
        },
    },
    waehrung: {
        fieldName: 'waehrung',
        get: (csvRow: object) => {
            const waehrung = 'Waehrung' in csvRow ? (csvRow.Waehrung as string) : undefined;
            return waehrung;
        },
    },
} as const;
