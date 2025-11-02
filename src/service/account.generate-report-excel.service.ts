import { AbstractService } from '#app/shared/abstract.service.js';
import { getLogger } from '#app/shared/logging/index.js';
import { Hierarchy } from '#app/modules/hierarchy/tree.js';
import * as XLSX from 'xlsx';
import { AccountGenerateReportService } from './account.generate-report.service.js';

type ExcelRequest = {
    startDate: string;
    endDate: string;
};

type ExcelResponse = {
    startDate: string;
    endDate: string;
    columnHeaders: string[];
    categories: Hierarchy[];
};

export class AccountGenerateReportExcelService extends AbstractService<
    ExcelRequest,
    ExcelResponse
> {
    protected async runInTransaction(request: ExcelRequest): Promise<ExcelResponse> {
        this.l.info('receive');

        const generateReport = new AccountGenerateReportService();
        const { res, columnHeaders } = await generateReport.run(request);
        this.generateExcel(res, columnHeaders, '../reports/GuV');

        const response = {
            startDate: request.startDate,
            endDate: request.endDate,
            columnHeaders: columnHeaders,
            categories: res,
        };

        this.l.child({ ctx: { response } }).info('success');

        return response;
    }

    private generateExcel(flatHierarchy: Hierarchy[], headers: string[], fileName: string) {
        // Create worksheet data with headers
        const worksheetData = [
            [...headers],
            ...flatHierarchy.map(hierarchy => {
                // Create a row for each hierarchy item
                const row = [
                    // Indent based on level using spaces
                    ' '.repeat(hierarchy.level * 4) + hierarchy.name, // Indent name based on hierarchy level
                    ...hierarchy.values.map((value: any) => ({
                        t: 'n',
                        v: value,
                        z: '"€"#,##0.00',
                    })), // Format values as currency
                ];

                return row; // Return the row
            }),
        ];

        const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

        // Prepare the row outline structure
        const rowOutline: any[] = [];
        flatHierarchy.forEach(() => {
            const currentRow = { hpt: 20 }; // Set height for each row
            rowOutline.push(currentRow); // Keep all rows visible
        });

        // Assign row outline configuration to the worksheet
        worksheet['!rows'] = rowOutline;

        // Create a new workbook and append the worksheet
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Hierarchy');

        // Export the workbook to file
        XLSX.writeFile(workbook, `${fileName}.xlsx`);
    }

    private get l() {
        return getLogger().child({
            cls: 'AccountGenerateReportExcelService',
        });
    }
}
