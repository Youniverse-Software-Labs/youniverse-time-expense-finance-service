WITH RECURSIVE hierarchy AS (
    -- Anchor member: Start with the root nodes (top-level)
    SELECT
        id,
        name,
        parent_id,
        keywords,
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
    level
FROM
    hierarchy
ORDER BY
    level, id;

--was: select * from accounts;