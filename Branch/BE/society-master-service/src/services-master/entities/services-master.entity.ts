import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({
    name: 'services_master',
    schema: 'society_master'
})

export class ServicesMasterEntity {
    @PrimaryGeneratedColumn('uuid')
    service_id: string;

    @Column({ length: 50 })
    service_code: string;

    @Column({ length: 150 })
    service_name: string;

    @Column({ type: 'text', nullable: true })
    description?: string;

    @Column({ length: 30, nullable: true })
    service_type?: string;

    @Column({ type: 'boolean', default: false })
    is_mandatory: boolean;

    @Column({ type: 'text', nullable: true })
    icon_url?: string;

    @Column({ type: 'jsonb', nullable: true })
    metadata?: Record<string, any>;

    @Column({ type: 'int', default: 0 })
    display_order: number;

    @Column({ type: 'boolean', default: true })
    is_active: boolean;

    @Column({ type: 'boolean', default: false })
    is_deleted: boolean;

    @Column({ type: 'uuid', nullable: true })
    created_by?: string;

    @CreateDateColumn({ type: 'timestamptz', default: () => 'NOW()' })
    created_at: Date;

    @Column({ type: 'uuid', nullable: true })
    updated_by?: string;

    @UpdateDateColumn({ type: 'timestamptz', nullable: true })
    updated_at?: Date;
}
