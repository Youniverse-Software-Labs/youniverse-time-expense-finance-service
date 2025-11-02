import convict, { Schema } from 'convict';
import { IAppConfig } from './app-config.interface.js';

const schema: Schema<IAppConfig> = {
    env: {
        format: ['production', 'development', 'test'],
        default: 'development',
        arg: 'node-env',
        env: 'NODE_ENV',
        doc: 'Node environment',
    },
    isExposeSwagger: {
        format: Boolean,
        default: false,
        arg: 'is-expose-swagger',
        env: 'IS_EXPOSE_SWAGGER',
        doc: 'If Swagger documentation is exposed',
    },
    logLevel: {
        format: String,
        default: 'info',
        arg: 'log-level',
        env: 'LOG_LEVEL',
        doc: 'Log level',
    },
    http: {
        port: {
            format: Number,
            default: 3000,
            arg: 'http-port',
            env: 'HTTP_PORT',
            doc: 'HTTP port for the server to listen on',
        },
    },
    database: {
        host: {
            format: String,
            default: null,
            arg: 'database-host',
            env: 'DB_HOST',
            doc: 'Database host address',
        },
        port: {
            format: Number,
            default: null,
            arg: 'database-port',
            env: 'DB_PORT',
            doc: 'Database port',
        },
        username: {
            format: String,
            default: null,
            arg: 'database-username',
            env: 'DB_USER',
            doc: 'Database user name',
        },
        password: {
            format: String,
            default: null,
            arg: 'database-password',
            env: 'DB_PASSWORD',
            doc: 'Database user password',
        },
        database: {
            format: String,
            default: null,
            arg: 'database-database',
            env: 'DB_NAME',
            doc: 'Database name',
        },
        logging: {
            format: Boolean,
            default: false,
            arg: 'database-logging',
            env: 'DB_LOGGING',
            doc: 'If database logging switched on',
        },
    },
    azure: {
        identityIssuerUri: {
            format: String,
            default: null,
            arg: 'azure-identity-issuer-uri',
            env: 'AZURE_IDENTITY_ISSUER_URI',
            doc: 'Uri of the identity issuer.',
        },
        isAuthorize: {
            format: Boolean,
            default: null,
            arg: 'azure-is-authorize',
            env: 'AUTHORIZE',
            doc: 'Boolean field, dunno yet what it does.',
        },
    },
};

const convictDef = convict(schema);

convictDef.validate({ allowed: 'strict' });

export const appConfig = convictDef.getProperties();
