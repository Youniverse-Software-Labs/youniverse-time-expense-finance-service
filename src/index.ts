/**
 * The Index
 * =========
 * Starts runnable based on the arguments.
 *
 * Available runnables
 * - api-server
 */
import './preload.js';
import esMain from 'es-main';

const runnable = process.argv[2] ?? 'api-server';

if (esMain(import.meta)) {
    if (runnable === 'api-server') {
        import('./api-server.runnable.js');
    }
}
