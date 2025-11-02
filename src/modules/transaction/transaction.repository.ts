// noinspection JSVoidFunctionReturnValueUsed

import { dataSource } from '#app/configs/index.js';
import { TransactionDao } from './transaction.dao.js';
import {
    SearchTransactionsRequest,
    TransactionReportDatabaseResult,
    TransactionReportRequest,
} from './transaction.type.js';
import { TransactionProcessor } from './transaction.types.js';

export const TransactionRepository = dataSource.getRepository(TransactionDao).extend({
    async searchTransactions(request: SearchTransactionsRequest) {
        const queryParts: string[] = [];
        const queryParams: string[] = [];

        // Normalize parameters by treating empty strings as undefined
        const searchTerm = request.searchTerm?.trim() || undefined;
        const startDate = request.startDate?.trim() || undefined;
        const endDate = request.endDate?.trim() || undefined;

        // Build the query dynamically based on which parameters are defined
        if (searchTerm) {
            queryParts.push(`verwendungszweck ILIKE $${queryParams.length + 1}`);
            queryParams.push(`%${searchTerm}%`);
        }

        if (startDate && endDate) {
            queryParts.push(
                `buchungsdatum BETWEEN $${queryParams.length + 1} AND $${queryParams.length + 2}`,
            );
            queryParams.push(startDate, endDate);
        } else if (startDate) {
            queryParts.push(`buchungsdatum >= $${queryParams.length + 1}`);
            queryParams.push(startDate);
        } else if (endDate) {
            queryParts.push(`buchungsdatum <= $${queryParams.length + 1}`);
            queryParams.push(endDate);
        }

        // Construct the full query
        const queryText = `
                SELECT * FROM transactions
                                  ${queryParts.length ? 'WHERE ' + queryParts.join(' AND ') : ''}
                ORDER BY buchungsdatum DESC;  -- Sort by buchungsdatum in descending order
            `;

        console.log(queryText + ' param: ' + queryParams);

        try {
            const result = await this.query(queryText, queryParams);
            console.log('Query Result:', result);
            const transactions = result as TransactionDao[];

            console.log('Transactions:', transactions);
            const processor = new TransactionProcessor();
            return transactions.map(transaction => processor.toPostingLine(transaction));
        } catch (error) {
            console.error('Query Error:', error);
        }
    },
    async getReportValues(
        valueRequest: TransactionReportRequest,
    ): Promise<TransactionReportDatabaseResult[]> {
        return this.manager.query<TransactionReportDatabaseResult[]>(
            `
                    SELECT
                        buchungsdatum,
                        a.account_id AS account_id,
                        a2.name as account_name,
                        transaction_id,
                        betrag,
                        waehrung,
                        kontonummer
                    FROM transactions
                            JOIN public.account_transactions a ON transactions.id = a.transaction_id
                            join public.accounts a2 on a2.id = a.account_id
                    WHERE buchungsdatum >= TO_DATE($1, 'YYYY-MM')
                      AND buchungsdatum < TO_DATE($2, 'YYYY-MM') + INTERVAL '1 month'
                    order by buchungsdatum asc;
            `,
            [valueRequest.startDate, valueRequest.endDate],
        );
    },
});
