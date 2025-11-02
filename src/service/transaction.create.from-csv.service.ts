import { AbstractService } from '#app/shared/abstract.service.js';
import csv from 'csv-parser';
import { Context } from 'koa';
import { getLogger } from '#app/shared/logging/index.js';
import { pipeline } from 'node:stream';
import busboy, { Busboy, FileInfo } from 'busboy';
import { TransactionDao } from '#app/modules/transaction/transaction.dao.js';
import { RoutingControllersError } from '#app/shared/error/plugins/routing-controllers/index.js';
import { TransactionError } from '#app/modules/transaction/transaction.error.js';
import { TransactionRepository } from '#app/modules/transaction/transaction.repository.js';
import { CSV_TRANSACTION_PARSE_LIBRARY } from '#app/modules/transaction/transaction.constant.js';

const SUPPORTED_MIMETYPES = ['text/csv', 'application/csv', 'application/octet-stream'];

export class TransactionCreateFromCsvService extends AbstractService<Context, void> {
    protected async runInTransaction(ctx: Context): Promise<void> {
        this.l.info('receive');

        const values = await this.getCsvValues(ctx);

        await this.transactionRepository.insert(values);

        this.l.child({ ctx: { values } }).info('success');
    }

    private getCsvValues(ctx: Context): Promise<Partial<TransactionDao>[]> {
        /**
         * No file present in Request throw error.
         */
        let isFilePresent = false;
        const results: Partial<TransactionDao>[] = [];

        const bb = this.provideBuyBoy(ctx);

        return new Promise<Partial<TransactionDao>[]>((resolve, reject) => {
            bb.on('file', (name, fileStream, fileMetadata: FileInfo) => {
                const fileLogger = this.l.child({
                    ctx: { name, ...fileMetadata },
                    fn: 'handleFileEvent',
                });
                fileLogger.info('receive');

                if (!this.isFileValid(fileMetadata)) {
                    fileStream.destroy();
                    reject(
                        new RoutingControllersError(TransactionError.UNSUPPORTED_MIMETYPE, {
                            mimeType: fileMetadata.mimeType,
                        }),
                    );
                }

                isFilePresent = true;

                fileStream
                    .pipe(csv({ separator: ';' }))
                    .on('data', csvRow => {
                        const transaction = this.parseTransactionRow(csvRow);
                        if (transaction) results.push(transaction);
                    })
                    .on('end', () => {
                        resolve(results);
                    })
                    .on('error', error => {
                        reject(error);
                        fileStream.destroy();
                    });

                fileStream.on('end', () => fileLogger.info('finish'));
            });

            bb.on('finish', () => {
                if (!isFilePresent) {
                    reject(new RoutingControllersError(TransactionError.CSV_MISSING));
                    bb.destroy();
                } else {
                    this.l.info('Parse finish.');
                }
            });

            bb.on('error', error => {
                this.l.child({ ctx: { error } }).error('Stream error.');
                reject(error);
                bb.destroy();
            });
        });
    }

    private parseTransactionRow(csvRow: unknown): undefined | Partial<TransactionDao> {
        if (!csvRow || typeof csvRow !== 'object') return;
        const transaction: Partial<TransactionDao> = {};
        Object.keys(CSV_TRANSACTION_PARSE_LIBRARY).forEach(field => {
            const fieldMetadata = CSV_TRANSACTION_PARSE_LIBRARY[field];
            const value = fieldMetadata.get(csvRow);
            if (!value) return;
            transaction[fieldMetadata.fieldName] = value as never;
        });
        return transaction;
    }

    private isFileValid(fileMetadata: FileInfo): boolean {
        const isSupportedMimeTpye = SUPPORTED_MIMETYPES.includes(fileMetadata.mimeType);
        this.l
            .child({
                ctx: { fileMetadata, isSupportedMimeTpye },
                fn: 'validateFile',
            })
            .info('validate');
        return isSupportedMimeTpye;
    }

    private provideBuyBoy(ctx: Context): Busboy {
        const busboyInstance = busboy({ headers: ctx.req.headers });
        const callback = (error?: NodeJS.ErrnoException | null) => {
            if (error) {
                this.l.child({ fn: 'provideBuyBoy', ctx: { error } }).error('busboy error');
                busboyInstance.emit('error', error);
            }
        };
        pipeline(ctx.req, busboyInstance, callback);
        return busboyInstance;
    }

    private get transactionRepository(): typeof TransactionRepository {
        return this.manager!.withRepository(TransactionRepository);
    }

    private get l() {
        return getLogger().child({
            cls: 'TransactionCreateFromService',
        });
    }
}
