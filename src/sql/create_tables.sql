-- Creating Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
                                            id SERIAL PRIMARY KEY,
                                            kontonummer VARCHAR(50),
                                            buchungsdatum DATE,
                                            valuta DATE,
                                            empfaenger1 VARCHAR(255),
                                            empfaenger2 VARCHAR(255),
                                            verwendungszweck VARCHAR(2048),
                                            betrag NUMERIC,
                                            waehrung VARCHAR(10)
);

-- Accounts Table with parent_id
CREATE TABLE IF NOT EXISTS Accounts (
                                        id SERIAL PRIMARY KEY,
                                        name VARCHAR(255),
                                        parent_id INT,
                                        keywords TEXT,
                                        formula TEXT,
                                        FOREIGN KEY (parent_id) REFERENCES Accounts(id) ON DELETE CASCADE
);

-- account_transactions Table
CREATE TABLE IF NOT EXISTS account_transactions (
                                                   account_id INT,
                                                   transaction_id INT,
                                                   PRIMARY KEY (account_id, transaction_id),
                                                   FOREIGN KEY (account_id) REFERENCES Accounts(id),
                                                   FOREIGN KEY (transaction_id) REFERENCES Transactions(id)
);

-- Insert root accounts
INSERT INTO Accounts (name) VALUES
                                ('Einkommen'),
                                ('Ausgaben');

-- Get the ID of the 'Einkommen' account
WITH income_id AS (
    SELECT id FROM Accounts WHERE name = 'Einkommen'
)
-- Insert sub-accounts for 'Einkommen'
INSERT INTO Accounts (name, parent_id)
SELECT 'Gehalt', id FROM income_id UNION ALL
SELECT 'Boni', id FROM income_id UNION ALL
SELECT 'Freiberuflich', id FROM income_id UNION ALL
SELECT 'Einmalanlagen', id FROM income_id UNION ALL
SELECT 'Mieteinnahmen', id FROM income_id UNION ALL
SELECT 'Sonstiges Einkommen', id FROM income_id UNION ALL
SELECT 'Dividenden', id FROM income_id;

-- Get the ID of the 'Ausgaben' account
WITH expenses_id AS (
    SELECT id FROM Accounts WHERE name = 'Ausgaben'
)
-- Insert sub-accounts for 'Ausgaben'
INSERT INTO Accounts (name, parent_id)
SELECT 'Wohnkosten', id FROM expenses_id UNION ALL
SELECT 'Lebensmittel', id FROM expenses_id UNION ALL
SELECT 'Transport', id FROM expenses_id UNION ALL
SELECT 'Gesundheitswesen', id FROM expenses_id UNION ALL
SELECT 'Körperpflege', id FROM expenses_id UNION ALL
SELECT 'Kleidung', id FROM expenses_id UNION ALL
SELECT 'Unterhaltung', id FROM expenses_id UNION ALL
SELECT 'Reisen', id FROM expenses_id UNION ALL
SELECT 'Hobbys', id FROM expenses_id UNION ALL
SELECT 'Geschenke', id FROM expenses_id UNION ALL
SELECT 'Schuldenzahlungen', id FROM expenses_id UNION ALL
SELECT 'Ersparnisse', id FROM expenses_id UNION ALL
SELECT 'Versicherung', id FROM expenses_id UNION ALL
SELECT 'Bildung', id FROM expenses_id UNION ALL
SELECT 'Kinderbetreuung', id FROM expenses_id UNION ALL
SELECT 'Sonstige Ausgaben', id FROM expenses_id UNION ALL
SELECT 'Steuern', id FROM expenses_id;

-- Get the ID of the 'Transport' account
WITH transport_id AS (
    SELECT id FROM Accounts WHERE name = 'Transport'
)
-- Insert sub-accounts for 'Transport'
INSERT INTO Accounts (name, parent_id)
SELECT 'Auto', id FROM transport_id UNION ALL
SELECT 'Andere', id FROM transport_id UNION ALL
SELECT 'Taxi', id FROM transport_id;

-- Get the ID of the 'Wohnkosten' account
WITH living_id AS (
    SELECT id FROM Accounts WHERE name = 'Wohnkosten'
)
-- Insert sub-accounts for 'Wohnkosten'
INSERT INTO Accounts (name, parent_id)
SELECT 'Strom', id FROM living_id UNION ALL
SELECT 'Haushaltsnahe Dienstleistungen / Reparaturen', id FROM living_id UNION ALL
SELECT 'Anschaffung Haus & Garten', id FROM living_id UNION ALL
SELECT 'Miete', id FROM living_id UNION ALL
SELECT 'Nebenkosten', id FROM living_id UNION ALL
SELECT 'Wasser', id FROM living_id;

-- Get the ID of the 'Lebensmittel' account
WITH food_id AS (
    SELECT id FROM Accounts WHERE name = 'Lebensmittel'
)
-- Insert sub-accounts for 'Lebensmittel'
INSERT INTO Accounts (name, parent_id)
SELECT 'Auswärts Essen', id FROM food_id UNION ALL
SELECT 'Einkäufe', id FROM food_id;

-- Get the ID of the 'Wohnkosten' account
WITH obi_id AS (
    SELECT id FROM Accounts WHERE name = 'Anschaffung Haus & Garten'
)
-- Insert sub-accounts for 'anschaffung haus'
INSERT INTO Accounts (name, parent_id)
SELECT 'Obi', id FROM obi_id;

ALTER TABLE account_transactions
    ADD CONSTRAINT fk_account
        FOREIGN KEY (account_id)
            REFERENCES accounts(id)
            ON DELETE CASCADE;
