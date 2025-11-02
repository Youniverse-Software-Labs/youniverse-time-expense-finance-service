# time-expense-finance-service

Raw financial Data microservice.

# Development

## Start Docker Local Dev

```
docker-compose -f docker-compose.dev.yml --env-file .env up --build
```

## Rebuild from scratch

```
docker-compose down --volumes
docker-compose build --no-cache
docker-compose up
```

# Upload data

`curl -X POST http://{{HOST}}/api/v1/transactions/csv -F "file=@{{PATH}}.csv" -H "Authorization: Bearer {{TOKEN}}"`

# API Endpoint Refactoring

## 1. **GET /transactions/uncategorized**

-   **New Endpoint:** `GET /api/v1/transactions/postings/uncategorized`
-   **Controller:** `TransactionPotinglinesUncategorizedListController`

## 2. **GET /categories**

-   **New Endpoint:** `GET /api/v1/accounts/hierarchies`
-   **Controller:** `AccountHierarchyListontroller`

## 3. **GET /**

-   **New Endpoint:** `GET /api/v1/accounts/display`
-   **Controller:** `AccountHierarchyDisplayController`

## 4. **POST /report**

-   **New Endpoint:** `POST /api/v1/report`
-   **Controller:** `ReportRequestController`

## 5. **POST /value**

-   **New Endpoint:** `POST /api/v1/value`
-   **Controller:** `ValueRequestController`

## 6. **DELETE /category/:id**

-   **New Endpoint:** `DELETE /api/v1/accounts/{id}`
-   **Controller:** `AccountDeleteController`

## 7. **POST /category/create**

-   **New Endpoint:** `POST /api/v1/accounts`
-   **Controller:** `AccountCreateController`

## 8. **POST /import/mapping/update**

-   **New Endpoint:** `POST /api/v1/transactions/postings`
-   **Controller:** `TransactionPotinglinesListController`

## 9. **GET /postings/details/:accountId/:year/:month**

-   **New Endpoint:** `GET /api/v1/transactions/postings/{accountId}/{year}/{month}`
-   **Controller:** `TransactionPotinglinesListController`

## 10. **POST /postings/details/search**

-   **New Endpoint:** `POST /api/v1/transactions/postings/search`
-   **Controller:** `TransactionPotinglinesSearchontroller`

## 11. **POST /update-categories**

-   **New Endpoint:** `POST /api/v1/transactions/postings`
-   **Controller:** `TransactionPotinglinesListController`

## 12. **POST /upload**

-   **New Endpoint:** `POST /api/v1/transactions`
-   **Controller:** `TransactionCreateFromController`
