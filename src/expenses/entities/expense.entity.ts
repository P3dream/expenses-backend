// expenses/entities/expense.entity.ts
import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../utils/entities/baseEntity';

@Entity()
export class Expense extends BaseEntity {
  @Column()
  description: string;

  @Column('decimal')
  amount: number;

  @Column()
  category: string;

  @Column({ type: 'date' })
  date: Date;

  @Column({ nullable: true })
  notes?: string;
}
