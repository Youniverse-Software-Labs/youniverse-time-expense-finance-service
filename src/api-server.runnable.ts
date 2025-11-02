/**
 * Api Server (Runnable)
 * =====================
 * Starts HTTP server (Koa REST) with all the bells and whistles
 */
import { Application } from '#app/shared/application.js';
import { appConfig, dataSource, IAppConfig } from '#app/configs/index.js';
import { getLogger } from '#app/shared/logging/index.js';
import { ApiServerDaemon } from './api/index.js';

(async () => {
    getLogger().info('Booting app...');
    const app = new Application<IAppConfig>({
        appConfig,
        daemons: [new ApiServerDaemon(appConfig)],
    });
    getLogger().info('Booting daemons...');
    await app.boot();

    getLogger().info('Creating database connection...');
    await dataSource.initialize();

    getLogger().info('Starting daemons...');
    await app.start();
})();
