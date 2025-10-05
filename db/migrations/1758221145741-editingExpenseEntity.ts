import { MigrationInterface, QueryRunner } from "typeorm";

export class EditingExpenseEntity1758221145741 implements MigrationInterface {
    name = 'EditingExpenseEntity1758221145741'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "expense" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "expense" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "expense" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "expense" DROP CONSTRAINT "PK_edd925b450e13ea36197c9590fc"`);
        await queryRunner.query(`ALTER TABLE "expense" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "expense" ADD "id" uuid NOT NULL DEFAULT uuid_generate_v4()`);
        await queryRunner.query(`ALTER TABLE "expense" ADD CONSTRAINT "PK_edd925b450e13ea36197c9590fc" PRIMARY KEY ("id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "expense" DROP CONSTRAINT "PK_edd925b450e13ea36197c9590fc"`);
        await queryRunner.query(`ALTER TABLE "expense" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "expense" ADD "id" SERIAL NOT NULL`);
        await queryRunner.query(`ALTER TABLE "expense" ADD CONSTRAINT "PK_edd925b450e13ea36197c9590fc" PRIMARY KEY ("id")`);
        await queryRunner.query(`ALTER TABLE "expense" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "expense" DROP COLUMN "updatedAt"`);
        await queryRunner.query(`ALTER TABLE "expense" DROP COLUMN "createdAt"`);
    }

}
