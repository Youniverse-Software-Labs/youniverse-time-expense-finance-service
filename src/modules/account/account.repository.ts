import { dataSource } from '#app/configs/index.js';
import { Not, IsNull } from 'typeorm';
import { AccountDao } from './account.dao.js';
import { AccountValue, AccountWithHierarchy } from './account.types.js';

export const AccountRepository = dataSource.getRepository(AccountDao).extend({
    getCalculated(): Promise<AccountDao[]> {
        return this.find({
            where: {
                formula: Not(IsNull()),
            },
        });
    },
    async getWithHierarchy(): Promise<AccountWithHierarchy[]> {
        const res = await this.manager.query<AccountWithHierarchy[]>(`
                WITH RECURSIVE hierarchy AS (
                    -- Anchor member: Start with the root nodes (top-level)
                    SELECT
                        id,
                        name,
                        parent_id,
                        keywords,
                        formula,
                        1 AS level
                    FROM
                        accounts
                    WHERE
                        parent_id IS NULL

                    UNION ALL

                    -- Recursive member: Join to find child nodes
                    SELECT
                        a.id,
                        a.name,
                        a.parent_id,
                        a.keywords,
                        a.formula,
                        h.level + 1 AS level
                    FROM
                        accounts a
                            JOIN
                        hierarchy h ON a.parent_id = h.id
                )
                SELECT
                    id,
                    name,
                    parent_id,
                    keywords,
                    formula,
                    level
                FROM
                    hierarchy
                ORDER BY
                    level, id;
            `);
        return res;
    },
    async getAccountValues(accountId: number): Promise<AccountValue[]> {
        return this.manager.query<AccountValue[]>(
            `
                -- Define the base root node ID, for example, 2 for 'Ausgaben' or 1 for 'Einkommen'
                WITH RECURSIVE AccountHierarchy AS (
                    -- Start with the base root node ID
                    SELECT id
                    FROM accounts
                    WHERE id = $1 -- Change 1 to the desired root node ID

                    UNION ALL

                    -- Recursively find all descendant accounts
                    SELECT a.id
                    FROM accounts a
                            INNER JOIN AccountHierarchy ah ON a.parent_id = ah.id
                )
                -- Sum all transactions associated with the accounts in the hierarchy
                SELECT t.betrag, t.buchungsdatum,t.id
                FROM AccountHierarchy ah
                        JOIN account_transactions at ON ah.id = at.account_id
                        JOIN transactions t ON at.transaction_id = t.id;
                `,
            [accountId],
        );
    },
});
