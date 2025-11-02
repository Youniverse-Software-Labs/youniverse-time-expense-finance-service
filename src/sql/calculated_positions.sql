SELECT
    id,
    name,
    parent_id,
    keywords,
    formula,
    0
FROM
    accounts
WHERE
    formula is not null

