WITH RECURSIVE AccountHierarchy AS (
    -- Start with the given account
    SELECT id
    FROM accounts
    WHERE id = $1  -- $1 is the account ID passed as a parameter

    UNION ALL

    -- Recursively find all subaccounts
    SELECT a.id
    FROM accounts a
             JOIN AccountHierarchy ah ON a.parent_id = ah.id
)
SELECT
    transactions.*
FROM
    AccountHierarchy
        JOIN
    account_transactions ON account_transactions.account_id = AccountHierarchy.id
        JOIN
    transactions ON account_transactions.transaction_id = transactions.id
WHERE
        TO_CHAR(transactions.buchungsdatum, 'YYYY-MM') = $2;  -- $2 is the date parameter