import swaggerJsdoc from 'swagger-jsdoc';
import { Type } from '@sinclair/typebox';
import * as AccountRequestTypes from '#app/api/rest/account/request/index.js';
import * as AccountResponseTypes from '#app/api/rest/account/response/index.js';
import * as AccountTransactionResponseTypes from '#app/api/rest/account-transaction/response/index.js';
import * as TransactionRequestTypes from '#app/api/rest/transaction/request/index.js';
import * as TransactionResponseTypes from '#app/api/rest/transaction/response/index.js';
import * as ValueRequestTypes from '#app/api/rest/value/request/index.js';
import * as ValueResponseTypes from '#app/api/rest/value/response/index.js';
import * as ReportRequestTypes from '#app/api/rest/report/request/index.js';
import * as ReportResponseTypes from '#app/api/rest/report/response/index.js';

const options: swaggerJsdoc.Options = {
    failOnErrors: true,
    definition: {
        openapi: '3.0.0',
        info: {
            title: process.env.npm_package_name || '',
            version: process.env.npm_package_version || '',
            description: process.env.npm_package_description || '',
        },
        components: {
            schemas: {
                ...AccountRequestTypes,
                ...AccountResponseTypes,
                ...AccountTransactionResponseTypes,
                ...TransactionRequestTypes,
                ...TransactionResponseTypes,
                ...ValueRequestTypes,
                ...ValueResponseTypes,
                ...ReportRequestTypes,
                ...ReportResponseTypes,
            },
            responses: {
                ServerError: Type.Object({
                    name: Type.String(),
                    message: Type.String(),
                    properties: Type.Unknown(),
                    type: Type.Literal('ServerError'),
                }),
            },
        },
    },
    apis: ['./**/*.controller.ts'],
};

export const openapiSpecification = () => swaggerJsdoc(options);
