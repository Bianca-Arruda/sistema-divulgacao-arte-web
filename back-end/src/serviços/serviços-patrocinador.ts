import md5 from "md5";
import { getManager } from "typeorm";

import Usuário, { Status } from "../entidades/usuário";
import Patrocinador from '../entidades/patrocinador';
import ServiçosUsuário from "./serviços-usuário";
import ObraArte from "../entidades/obra-arte";
import Preferência from "../entidades/preferência";

export default class ServiçosPatrocinador { 
 constructor() {}
 
    static async cadastrarPatrocinador(request, response) {
        try {
            const { usuário_info, categoria, orçamento, telefone } = request.body;
            const { usuário, token } = await ServiçosUsuário.cadastrarUsuário(usuário_info);
            const entityManager = getManager();
            await entityManager.transaction(async (transactionManager) => {
                await transactionManager.save(usuário);
                const patrocinador = Patrocinador.create({ usuário, categoria, orçamento, telefone });
                await transactionManager.save(patrocinador);
                await transactionManager.update(Usuário, usuário.cpf, { status: Status.ATIVO });
                return response.json({ status: Status.ATIVO, token });
            });
        } catch (error) { return response.status(500).json({ erro: error }); }
    };

    static async buscarPatrocinador(request, response) {
        try {
            const cpf_encriptado = md5(request.params.cpf);
            const patrocinador = await Patrocinador.findOne({ where: { usuário: cpf_encriptado },
                relations: ["usuário"] });
            if (!patrocinador) return response.status(404).json({ erro: "Patrocinador não encontrado." });
            return response.json({ nome: patrocinador.usuário.nome, email: patrocinador.usuário.email,
                categoria: patrocinador.categoria,  orçamento: patrocinador.orçamento,
                telefone: patrocinador.telefone });
        } catch (error) { return response.status(500).json({ erro: "Erro BD : buscarPatrocinador" }); }
    };
    
    static async atualizarPatrocinador(request, response) {
        try {
            const { cpf, categoria, orçamento, telefone } = request.body;
            const cpf_encriptado = md5(cpf);
            await Patrocinador.update({ usuário: { cpf: cpf_encriptado } }, { categoria, orçamento, 
                telefone });
            return response.json();
        } catch (error) { return response.status(500).json({ erro: "Erro BD : atualizarPatrocinador" }); }
    };

    static async cadastrarPreferência(request, response) {
        try {
            const { id_obra_arte, interesse_compra, motivo_interesse, cpf } = request.body;
            const cpf_encriptado = md5(cpf);
            const patrocinador = await Patrocinador.findOne({ where: { usuário: cpf_encriptado } });
            const obra_arte = await ObraArte.findOne(id_obra_arte);
            const preferências = await Preferência.find({ where: { patrocinador, obra_arte }});
            if (preferências.length > 0) return response.status(404).json
                ({ erro: "O patrocinador já cadastrou preferência para a obra de arte." });
            await Preferência.create({ interesse_compra, motivo_interesse, patrocinador, obra_arte }).save();
            return response.json();
        } catch (error) { return response.status(500).json({ erro: "Erro BD : cadastrarPreferência" }); }
      };

    static async removerPreferência(request, response) {
        try {
            const id = request.params.id;
            await Preferência.delete(id);
            return response.json();
        } catch (error) { return response.status(500).json({ erro: "Erro BD : removerPreferência" }); }
    };

    static async buscarPreferênciasPatrocinador(request, response) {
        try {
            const cpf_encriptado = md5(request.params.cpf);
            const preferências = await Preferência.find({ where: { patrocinador: { usuário: cpf_encriptado } },
                relations: ["patrocinador", "patrocinador.usuário", "obra_arte", "obra_arte.artista", 
                "obra_arte.artista.usuário" ] });
            return response.json(preferências);
        } catch (error) { return response.status(500).json
           ({ erro: "Erro BD : buscarPreferênciasPatrocinador" }); }
      };

    static async buscarObrasArte(request, response) {
        try {
            const obras_arte = await ObraArte.find({ relations: ["artista", "artista.usuário"] });
        return response.json(obras_arte);
        } catch (error) { return response.status(500).json({ erro: "Erro BD : buscarObrasArte" }); }
    };

}