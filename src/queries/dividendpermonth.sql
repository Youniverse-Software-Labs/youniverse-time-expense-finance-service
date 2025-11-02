SELECT
    EXTRACT(YEAR FROM buchungsdatum) AS year,
    EXTRACT(MONTH FROM buchungsdatum) AS month,
    SUM(betrag) AS total_betrag
FROM
    transactions
WHERE
        verwendungszweck ILIKE '%dividende%'
GROUP BY
    year,
    month
ORDER BY
    year,
    month;