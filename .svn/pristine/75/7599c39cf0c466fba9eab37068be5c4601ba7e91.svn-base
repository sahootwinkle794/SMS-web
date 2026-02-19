import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'facilities_master', schema: 'society_master' })
export class FacilitiesMasterSqlEntity {

  @PrimaryGeneratedColumn('uuid')
  facility_id: string;

  @Column({ length: 50 })
  facility_code: string;

  @Column({ length: 150 })
  facility_name: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'boolean', default: true })
  maintenance_required: boolean;

  @Column({ type: 'text', nullable: true })
  icon_url?: string;

  @Column({ type: 'int', default: 0 })
  display_order: number;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: any;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @Column({ type: 'boolean', default: false })
  is_deleted: boolean;

  @Column({ type: 'uuid', nullable: true })
  created_by?: string;

  @CreateDateColumn({ type: 'timestamptz', default: () => 'NOW()', })
  created_at: Date;

  @Column({ type: 'uuid', nullable: true })
  updated_by?: string;

  @UpdateDateColumn({ type: 'timestamptz', nullable: true })
  updated_at?: Date;

}
