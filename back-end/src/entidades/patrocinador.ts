import { BaseEntity, Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn }
from "typeorm";

import Usuário from "./usuário";
import Preferência from "./preferência";

export enum Categoria { Pessoa = "pessoa", Empresa = "empresa", Governo = "governo" };

@Entity()
export default class Patrocinador extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({ type: "enum", enum: Categoria })
    categoria: Categoria;
    
    @Column("decimal", { precision: 12, scale: 2 }) 
    orçamento: number;

    @Column()
    telefone: string;
    
    @OneToMany(() => Preferência, (preferência) => preferência.patrocinador)
    preferências: Preferência[];
    
    @OneToOne(() => Usuário, usuário => usuário.patrocinador, { onDelete: "CASCADE" })
    @JoinColumn()
    usuário: Usuário;
}