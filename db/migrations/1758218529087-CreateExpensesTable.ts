import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateExpensesTable1758218529087 implements MigrationInterface {
    name = 'CreateExpensesTable1758218529087'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "expense" ("id" SERIAL NOT NULL, "description" character varying NOT NULL, "amount" numeric NOT NULL, "category" character varying NOT NULL, "date" TIMESTAMP NOT NULL, "notes" character varying, CONSTRAINT "PK_edd925b450e13ea36197c9590fc" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "expense"`);
    }

}
