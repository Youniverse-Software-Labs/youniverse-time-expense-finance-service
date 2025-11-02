import { AbstractService } from '#app/shared/abstract.service.js';
import { getLogger } from '#app/shared/logging/index.js';
import { TransactionRepository } from '#app/modules/transaction/transaction.repository.js';
import { AccountRepository } from '#app/modules/account/account.repository.js';
import Big from 'big.js';
import { Hierarchy } from '#app/modules/hierarchy/tree.js';
import { ArithmeticExpression } from '#app/shared/arithmetic-expression.parse.js';

type ReportRequest = {
    startDate: string;
    endDate: string;
};

type ReportResponse = {
    res: Hierarchy[];
    columnHeaders: string[];
};

export class AccountGenerateReportService extends AbstractService<ReportRequest, ReportResponse> {
    protected async runInTransaction(request: ReportRequest): Promise<ReportResponse> {
        this.l.info('receive');

        const values = await this.transactionRepository.getReportValues(request);

        const accounts = await this.accountRepository.getWithHierarchy();

        const hierarchyWithMapping = Hierarchy.fromTableWithMapping(accounts);
        const aggregatedValues: Map<number, Map<number, Big>> = new Map<number, Map<number, Big>>();
        const maxMonth = this._calculateMonthDifference(request.startDate, request.endDate);
        for (const value of values) {
            const element: Hierarchy | undefined = hierarchyWithMapping.map.get(value.account_id);
            if (element) {
                const monthIndex = this._calculateMonthDifference(
                    request.startDate,
                    value.buchungsdatum,
                );
                element.addValue(value.betrag, monthIndex, aggregatedValues);
            }
        }

        for (const mapElement of hierarchyWithMapping.map.values()) {
            mapElement.storeValues(aggregatedValues, maxMonth, mapElement.id, true);
            let parentId = mapElement.parentId;
            while (parentId) {
                const parent = hierarchyWithMapping.map.get(parentId);
                parent?.storeValues(aggregatedValues, maxMonth, mapElement.id, false);
                if (parent?.parentId) parentId = parent?.parentId!;
                else parentId = undefined;
            }
        }

        const calculated = await this.accountRepository.getCalculated();

        for (const toCompute of calculated) {
            const arithmeticExpression = new ArithmeticExpression(toCompute.formula);
            if (!arithmeticExpression.value) {
                /**
                 * throw error to abort operation,
                 * or disregard the invalid expression?
                 */
                break;
            }
            const row = hierarchyWithMapping.map.get(arithmeticExpression.value.variableId);
            const target = hierarchyWithMapping.map.get(toCompute.id);
            if (!row || !target) {
                /**
                 * throw error to abort operation?
                 * or break current loop and continue?
                 */
                break;
            }
            this.l.info(row);
            const computedResult = [];
            for (const value of row.values) {
                computedResult.push(value * arithmeticExpression.value.literal);
            }
            target.values = computedResult;
            const mapping = new Map<number, Big>();
            let month = 0;
            for (const monthValue of computedResult) {
                mapping.set(month, new Big(monthValue));
                month++;
            }

            aggregatedValues.set(toCompute.id!, mapping);
        }

        for (const mapElement of hierarchyWithMapping.map.values()) {
            mapElement.storeValues(aggregatedValues, maxMonth, mapElement.id, true);
            let parentId = mapElement.parentId;
            while (parentId) {
                const parent = hierarchyWithMapping.map.get(parentId);
                parent?.storeValues(aggregatedValues, maxMonth, mapElement.id, false);
                if (parent?.parentId) parentId = parent?.parentId!;
                else parentId = undefined;
            }
        }

        const res: Hierarchy[] = [...this.flattenHierarchy(hierarchyWithMapping.roots)];

        for (const hier of res) {
            const array = hier.values;
            let total = 0;
            for (const number of array) {
                total += number;
            }
            array.push(total);
        }

        const columnHeaders = [
            'Position',
            ...this.generateColumnHeaders(request.startDate, request.endDate),
            'YTD',
        ];

        this.l.child({ ctx: { res, columnHeaders } }).info('success');

        return { res, columnHeaders };
    }

    private generateColumnHeaders(startDate: string, endDate: string) {
        const headers = [];
        const current = new Date(startDate);
        const end = new Date(endDate);

        while (current <= end) {
            const month = String(current.getMonth() + 1).padStart(2, '0'); // Get month and pad with leading zero if necessary
            const year = current.getFullYear();
            headers.push(`${month}-${year}`);
            current.setMonth(current.getMonth() + 1); // Move to the next month
        }

        return headers;
    }

    private flattenHierarchy(root: Hierarchy[]): Hierarchy[] {
        // Initialize the result list
        const result: Hierarchy[] = [];

        // Helper function for recursive depth-first traversal
        function traverse(nodes: Hierarchy[]): void {
            for (const node of nodes) {
                // Add the current node to the result list
                result.push(node);

                // Recursively traverse each child, if children exist
                if (node.children) {
                    traverse(node.children); // Recursive call to traverse each child node
                }
            }
        }

        // Start traversal from the root
        traverse(root);

        return result;
    }

    private _calculateMonthDifference(date1: string, date2: string): number {
        // Convert the date strings to Date objects
        const d1 = new Date(date1);
        const d2 = new Date(date2);

        // Extract the year and month from both dates
        const year1 = d1.getFullYear();
        const month1 = d1.getMonth(); // getMonth() is zero-based (0 = January, 11 = December)

        const year2 = d2.getFullYear();
        const month2 = d2.getMonth();

        // Calculate the difference in years and months
        const yearDifference = year2 - year1;
        const monthDifference = month2 - month1;

        // Total month difference
        return yearDifference * 12 + monthDifference;
    }

    private get accountRepository(): typeof AccountRepository {
        return this.manager!.withRepository(AccountRepository);
    }

    private get transactionRepository(): typeof TransactionRepository {
        return this.manager!.withRepository(TransactionRepository);
    }

    private get l() {
        return getLogger().child({
            cls: 'AccountGenerateReportService',
        });
    }
}
