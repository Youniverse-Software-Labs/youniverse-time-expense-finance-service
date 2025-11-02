/**
 * The Abstract Service
 * ====================
 * Extendable class serving out only one public function "run"
 * To comply with Single Objective Principle
 * Function runs in one single database transaction
 */
import { EntityManager } from 'typeorm';
import { dataSource } from '#app/configs/typeorm.config.js';

export abstract class AbstractService<K, T> {
    constructor(protected manager?: EntityManager) {}
    /**
     * Implement to provide functionality
     */
    protected abstract runInTransaction(props: K): Promise<T>;

    async run(props: K): Promise<T> {
        if (this.manager) {
            return this.manager.transaction(async () => {
                return this.runInTransaction(props);
            });
        } else {
            return dataSource.manager.transaction(async (manager: EntityManager) => {
                this.manager = manager;
                return this.runInTransaction(props);
            });
        }
    }
}
