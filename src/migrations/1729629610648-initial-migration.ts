import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1729629610648 implements MigrationInterface {
    name = 'InitialMigration1729629610648';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "transactions" (
                "id" SERIAL NOT NULL,
                "kontonummer" character varying(50),
                "buchungsdatum" date NOT NULL,
                "valuta" date NOT NULL,
                "empfaenger1" character varying(255) NOT NULL,
                "empfaenger2" character varying(255),
                "verwendungszweck" character varying(2048) NOT NULL,
                "betrag" numeric NOT NULL,
                "waehrung" character varying(10) NOT NULL,
                CONSTRAINT "PK_a219afd8dd77ed80f5a862f1db9" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "account_transactions" (
                "account_id" integer NOT NULL,
                "transaction_id" integer NOT NULL,
                CONSTRAINT "PK_cac72147b604032fb900c0f4997" PRIMARY KEY ("account_id", "transaction_id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "accounts" (
                "id" SERIAL NOT NULL,
                "name" character varying(255) NOT NULL,
                "keywords" text,
                "formula" text,
                "parent_id" integer,
                CONSTRAINT "PK_5a7a02c20412299d198e097a8fe" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            ALTER TABLE "account_transactions"
            ADD CONSTRAINT "FK_c8666116e82c770e788333f8120" FOREIGN KEY ("account_id") REFERENCES "accounts"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "account_transactions"
            ADD CONSTRAINT "FK_c246f0f5dde2a619289ad6cb517" FOREIGN KEY ("transaction_id") REFERENCES "transactions"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "accounts"
            ADD CONSTRAINT "FK_f7ea327e4100ce4d6002ecdd12b" FOREIGN KEY ("parent_id") REFERENCES "accounts"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "accounts" DROP CONSTRAINT "FK_f7ea327e4100ce4d6002ecdd12b"
        `);
        await queryRunner.query(`
            ALTER TABLE "account_transactions" DROP CONSTRAINT "FK_c246f0f5dde2a619289ad6cb517"
        `);
        await queryRunner.query(`
            ALTER TABLE "account_transactions" DROP CONSTRAINT "FK_c8666116e82c770e788333f8120"
        `);
        await queryRunner.query(`
            DROP TABLE "accounts"
        `);
        await queryRunner.query(`
            DROP TABLE "account_transactions"
        `);
        await queryRunner.query(`
            DROP TABLE "transactions"
        `);
    }
}
