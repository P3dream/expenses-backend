import { MigrationInterface, QueryRunner } from "typeorm";

export class EditingExpenseEntity1759697803916 implements MigrationInterface {
    name = 'EditingExpenseEntity1759697803916'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "expense" DROP COLUMN "date"`);
        await queryRunner.query(`ALTER TABLE "expense" ADD "date" date NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "expense" DROP COLUMN "date"`);
        await queryRunner.query(`ALTER TABLE "expense" ADD "date" TIMESTAMP NOT NULL`);
    }

}
