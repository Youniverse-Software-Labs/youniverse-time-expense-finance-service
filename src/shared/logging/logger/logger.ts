import * as Logger from 'bunyan';
import { ILogInfo, LoggerOptions } from './logger.types.js';
import { MASKED_FIELDS, REDACTION_MASK } from './logger.constants.js';
import { getRequestId } from '../index.js';

/**
 * These options are global and get modified whenever configureLogger is called.
 */
const OPTIONS: Logger.LoggerOptions & LoggerOptions = {
    name: process.env.npm_package_name ?? 'auction-service',
    version: process.env.npm_package_version || undefined,
    stream: stdoutControlledStream() as NodeJS.WritableStream,
    setupHelpers: {
        maskFields: MASKED_FIELDS,
    },
};

const logger = Logger.createLogger(Object.assign({}, OPTIONS, { setupHelpers: undefined }));

/**
 * Returns global logger object.
 *
 * @param {ILogInfo|undefined} obj
 * @returns Logger
 */
export function getLogger(obj?: ILogInfo): Logger {
    /**
     * it is executed before any process can set env variables
     * so directly setting in above option as a fallback, it doesn't reflect the actual level.
     */
    logger.level((process.env.LOG_LEVEL ?? 'info') as Logger.LogLevelString);
    /**
     * Injects global initial placeholder
     */
    const o = obj ?? {};
    const requestId = getRequestId();
    if (requestId) {
        o.requestId = requestId;
    }
    return logger.child(o);
}

/**
 * stdout with fields to be controlled in the stdout
 */
function stdoutControlledStream() {
    return {
        write: (entry: string) => {
            if (OPTIONS.setupHelpers?.maskFields) {
                OPTIONS.setupHelpers.maskFields.forEach((maskField: string) => {
                    /**
                     * recognizes masked field, replaces it
                     */
                    const maskRegex = new RegExp(`"${maskField}":\\s*".*?"`, 'g');
                    entry = entry.replace(maskRegex, `"${maskField}":"${REDACTION_MASK}"`);
                });
            }

            process.stdout.write(entry + '\n');
        },
    };
}
