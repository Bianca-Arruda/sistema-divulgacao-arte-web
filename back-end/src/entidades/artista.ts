import { BaseEntity, Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from 
"typeorm";

import Usuário from "./usuário";
import ObraArte from "./obra-arte";

export enum Formação {Autodidata = "autodidata", Acadêmica = "acadêmica"};
export enum Estilo {Abstrato = "abstrato", Realista = "realista", 
    Surrealista = "surrealista", Contemporâneo = "contemporâneo"
};

@Entity()
export default class Artista extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({ type: "enum", enum: Formação })
    formação: Formação;

    @Column({ type: "enum", enum: Estilo })
    estilo: Estilo;

    @OneToMany(() => ObraArte, (obra_arte) => obra_arte.artista)
    obras_arte: ObraArte[];
    
    @OneToOne(() => Usuário, (usuário) => usuário.artista, { onDelete: "CASCADE" })
    @JoinColumn()
    usuário: Usuário;
}