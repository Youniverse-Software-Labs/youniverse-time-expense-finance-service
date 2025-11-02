SELECT *
FROM transactions
WHERE id NOT IN (
    SELECT transaction_id
    FROM account_transactions
)
ORDER BY betrag ASC;
