-- Define the base root node ID, for example, 2 for 'Ausgaben' or 1 for 'Einkommen'
WITH RECURSIVE AccountHierarchy AS (
    -- Start with the base root node ID
    SELECT id
    FROM Accounts
    WHERE id = $1 -- Change 1 to the desired root node ID

    UNION ALL

    -- Recursively find all descendant accounts
    SELECT a.id
    FROM Accounts a
             INNER JOIN AccountHierarchy ah ON a.parent_id = ah.id
)
-- Sum all transactions associated with the accounts in the hierarchy
SELECT t.betrag, t.buchungsdatum,t.id
FROM AccountHierarchy ah
         JOIN account_transactions at ON ah.id = at.account_id
         JOIN transactions t ON at.transaction_id = t.id;
