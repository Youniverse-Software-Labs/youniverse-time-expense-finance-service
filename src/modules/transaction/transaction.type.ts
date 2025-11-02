export type TransactionReportRequest = {
    startDate: string;
    endDate: string;
};

export type TransactionReportDatabaseResult = {
    buchungsdatum: string;
    account_id: number;
    account_name: string;
    transaction_id: number;
    betrag: Big;
    waehrung: string;
    kontonummer: string;
};

export type SearchTransactionsRequest = {
    startDate: string;
    endDate: string;
    searchTerm: string;
};
