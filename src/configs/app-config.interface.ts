export interface IAppConfig {
    env: 'production' | 'development' | 'test';
    isExposeSwagger: boolean;
    logLevel: string;
    http: { port: number };
    database: {
        host: string;
        port: number;
        username: string;
        password: string;
        database: string;
        logging: boolean;
    };
    azure: {
        identityIssuerUri: string;
        isAuthorize: boolean;
    };
}
