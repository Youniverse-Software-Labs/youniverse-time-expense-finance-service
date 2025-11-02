SELECT
    EXTRACT(YEAR FROM buchungsdatum) AS year,
    SUM(betrag) AS total_betrag
FROM
    transactions
WHERE
        verwendungszweck ILIKE '%dividende%'
GROUP BY
    year
ORDER BY
    year;