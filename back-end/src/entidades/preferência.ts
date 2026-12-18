import { BaseEntity, Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 
"typeorm";

import Patrocinador from "./patrocinador";
import ObraArte from "./obra-arte";

@Entity()
export default class Preferência extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    interesse_compra: boolean;
    
    @Column()
    motivo_interesse: string;
    
    @ManyToOne(() => ObraArte, (obra_arte) => obra_arte.preferências, { onDelete: "CASCADE" })
    obra_arte: ObraArte;
    
    @ManyToOne(() => Patrocinador, (patrocinador) => patrocinador.preferências, { onDelete: "CASCADE" })
    patrocinador: Patrocinador;
}