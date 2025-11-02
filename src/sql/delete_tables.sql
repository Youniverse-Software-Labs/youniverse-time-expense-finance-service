-- Drop the existing foreign key constraint if it exists
ALTER TABLE account_transactions DROP CONSTRAINT IF EXISTS account_transactions_transaction_id_fkey;

-- Add the foreign key constraint with ON DELETE CASCADE
ALTER TABLE account_transactions
    ADD CONSTRAINT account_transactions_transaction_id_fkey
        FOREIGN KEY (transaction_id) REFERENCES transactions(id)
            ON DELETE CASCADE;

-- Delete all records from transactions
DELETE FROM transactions;
