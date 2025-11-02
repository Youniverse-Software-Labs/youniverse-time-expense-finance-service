import { KoaSwaggerUiOptions } from 'koa2-swagger-ui';
import { appConfig } from '#app/configs/app.config.js';

export const SWAGGER_JSON_ROUTE = '/swagger.json' as const;

export const KOA_SWAGGER_CONFIG: Partial<KoaSwaggerUiOptions> = {
    routePrefix: '/swagger',
    swaggerOptions: {
        url: SWAGGER_JSON_ROUTE,
    },
    exposeSpec: appConfig.isExposeSwagger,
} as const;
