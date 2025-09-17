import { CreateDateColumn, Column, BeforeUpdate, PrimaryGeneratedColumn, DeleteDateColumn } from 'typeorm';

export abstract class BaseEntity {
    @PrimaryGeneratedColumn('identity')
    id: number;

    @CreateDateColumn({
        name: 'fecha_creacion',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    fechaCreacion: Date;

    @Column({
        name: 'fecha_modificacion',
        type: 'timestamp',
        nullable: true,
        default: null,
    })
    fechaModificacion?: Date;

    @BeforeUpdate()
    updateFechaModificacion?() {
        this.fechaModificacion = new Date();
    }

    @DeleteDateColumn({ name: 'fecha_eliminacion', select: false })
    fechaEliminacion?: Date;
}
