import 'reflect-metadata';
import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { appConfig } from './app.config.js';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { DirectoryScan } from '#app/directory-scan.js';
import { AccountDao } from '#app/modules/account/account.dao.js';
import { AccountTransactionDao } from '#app/modules/account-transaction/account-transaction.js';
import { TransactionDao } from '#app/modules/transaction/transaction.dao.js';

const typeOrmOptionsConfiguration: DataSourceOptions = {
    type: 'postgres',
    host: appConfig.database.host,
    port: appConfig.database.port,
    username: appConfig.database.username,
    password: appConfig.database.password,
    database: appConfig.database.database,
    synchronize: false,
    logging: appConfig.database.logging,
    entities: [AccountDao, AccountTransactionDao, TransactionDao],
    migrations: [DirectoryScan.baseDir + '/migrations/**/*.{js,ts}'],
    namingStrategy: new SnakeNamingStrategy(),
};

export const dataSource: DataSource = new DataSource(typeOrmOptionsConfiguration);
