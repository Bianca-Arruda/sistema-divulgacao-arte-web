import { BaseEntity, Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

import Artista from "./artista";
import Preferência from "./preferência";

export enum Tipo { Pintura = "pintura", Escultura = "escultura"};
export enum Finalidade { Exposição = "exposição", Leilão = "leilão", AP = "acervo privado" };

@Entity()
export default class ObraArte extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    título: string;
    
    @Column({ type: "enum", enum: Tipo })
    tipo: Tipo;

    @Column()
    técnica: string;
    
    @Column({ type: "date" })
    data_criação: Date;
    
    @Column()
    detalhamento: string;
    
    @Column()
    disponível_venda: boolean;
    
    @Column({ type: "enum", enum: Finalidade })
    finalidade: Finalidade;
    
    @ManyToOne(() => Artista, (artista) => artista.obras_arte, { onDelete: "CASCADE" })
    artista: Artista;
    
    @OneToMany(() => Preferência, (preferência) => preferência.obra_arte)
    preferências: Preferência[];
}