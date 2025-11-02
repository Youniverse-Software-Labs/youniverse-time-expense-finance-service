import { AbstractService } from '#app/shared/abstract.service.js';
import { getLogger } from '#app/shared/logging/index.js';
import { AccountRepository } from '#app/modules/account/account.repository.js';
import Big from 'big.js';

type ValueRequest = {
    accountId: number;
    startDate?: string;
    endDate?: string;
};

export type ValueResponse = {
    value: number;
    parts: number;
};

export class AccountValueReportService extends AbstractService<ValueRequest, ValueResponse> {
    protected async runInTransaction(valueRequest: ValueRequest): Promise<ValueResponse> {
        this.l.info('receive');

        const result = await this.accountRepository.getAccountValues(valueRequest.accountId);

        let accountValues = result;

        if (valueRequest.startDate != null) {
            const startDate = new Date(valueRequest.startDate);
            accountValues = accountValues.filter(
                value => new Date(value.buchungsdatum) >= startDate,
            );
        }

        if (valueRequest.endDate != null) {
            const endDate = new Date(valueRequest.endDate);
            accountValues = accountValues.filter(value => new Date(value.buchungsdatum) <= endDate);
        }

        let totalValue = new Big(0);
        for (const simpleValue of accountValues) {
            totalValue = totalValue.add(simpleValue.betrag);
        }

        this.l
            .child({ ctx: { parts: accountValues.length, value: totalValue.toNumber() } })
            .info('success');

        return { parts: accountValues.length, value: totalValue.toNumber() };
    }

    private get accountRepository(): typeof AccountRepository {
        return this.manager!.withRepository(AccountRepository);
    }

    private get l() {
        return getLogger().child({
            cls: 'AccountValueReportService',
        });
    }
}
