import md5 from "md5";
import { getManager } from "typeorm";

import Usuário, { Status } from "../entidades/usuário";
import Artista from "../entidades/artista";
import ServiçosUsuário from "./serviços-usuário";
import ObraArte from "../entidades/obra-arte";
import Preferência from "src/entidades/preferência";

export default class ServiçosArtista {
  constructor() {}

  static async cadastrarArtista(request, response) {
      try {
        const { usuário_info, formação, estilo } = request.body;
        const { usuário, token } = await ServiçosUsuário.cadastrarUsuário(usuário_info);
        const entityManager = getManager();
        await entityManager.transaction(async (transactionManager) => {
          await transactionManager.save(usuário);
          const artista = Artista.create({ usuário, formação, estilo });
          await transactionManager.save(artista);
          await transactionManager.update(Usuário, usuário.cpf, { status: Status.ATIVO });
          return response.json({ status: Status.ATIVO, token });
        });
      } catch (error) { 
        return response.status(500).json({ erro: error }); 
      }
  };
  static async buscarArtista(request, response) {
    try {
      const cpf_encriptado = md5(request.params.cpf);
      const artista = await Artista.findOne({ where: { usuário: cpf_encriptado },
        relations: ["usuário"] });
      if (!artista) return response.status(404).json({ erro: "Artista não encontrado." });
      return response.json({ nome: artista.usuário.nome, email: artista.usuário.email,
        formação: artista.formação, estilo: artista.estilo});
    } catch (error) { return response.status(500).json({ erro: "Erro BD : buscarArtista" }); }
  };

  static async atualizarArtista(request, response) {
    try {
      const { cpf, formação, estilo } = request.body;
      const cpf_encriptado = md5(cpf);
      await Artista.update({ usuário: { cpf: cpf_encriptado } },
        { formação, estilo });
      return response.json();
    } catch (error) { return response.status(500).json({ erro: "Erro BD : atualizarArtista" }); }
  };

  static async cadastrarObraArte (request, response) {
    try {
      const {título, tipo, técnica, data_criação, detalhamento, disponível_venda, finalidade, 
        cpf} = request.body;
      const cpf_encriptado = md5(cpf);
      const artista = await Artista.findOne({ where: { usuário: cpf_encriptado },
        relations: ["usuário" ] });
      await ObraArte.create({título, tipo, técnica, data_criação, detalhamento, disponível_venda,
         finalidade, artista}).save();
      return response.json();
    } catch (error) { return response.status(500).json({ erro: "Erro BD : cadastrarObraArte" }); }
  };

  static async alterarObraArte(request, response) {
    try {
      const {id, título, tipo, técnica, data_criação, detalhamento, disponível_venda, 
        finalidade} = request.body;
      await ObraArte.update(id, {título, tipo, técnica, data_criação, detalhamento, disponível_venda,
         finalidade});
      return response.json();
    } catch (error) { return response.status(500).json({ erro: "Erro BD : alterarObraArte" }); }
  };

  static async removerObraArte(request, response) {
    try {
      const id_obra_arte = request.params.id;
      const obra_arte = await ObraArte.findOne(id_obra_arte);
      await ObraArte.remove(obra_arte);
      return response.json();
    } catch (error) { return response.status(500).json({ erro: "Erro BD : removerObraArte" }); }
  };

  static async buscarObrasArteArtista(request, response) {
    try {
      const cpf_encriptado = md5(request.params.cpf);
      const obras_arte = await ObraArte.find({ where: { artista: { usuário: cpf_encriptado } },
          relations: ["artista", "artista.usuário"] });
      return response.json(obras_arte);
    } catch (error) { return response.status(500).json
       ({ erro: "Erro BD : buscarObrasArteArtista" }); }
  };

  static filtrarTécnicasEliminandoRepetição(obras_arte: ObraArte[]) {
    let técnicas: { label: string, value: string }[];
    técnicas = obras_arte.filter((obra_arte, índice, obras_arte_antes_filtrar) =>
      obras_arte_antes_filtrar.findIndex
        (obra_arte_anterior => obra_arte_anterior.técnica === obra_arte.técnica) === índice)
        .map(obra_arte => ({ label: obra_arte.técnica, value: obra_arte.técnica }));
    return técnicas;
  };

  static async buscarTécnicasObrasArte(request, response) {
    try {
      const obras_arte = await ObraArte.find();
      const técnicas = ServiçosArtista.filtrarTécnicasEliminandoRepetição(obras_arte);
      return response.json(técnicas.sort());
    } catch (error) { return response.status(500).json
      ({ erro: "Erro BD : buscarTécnicasObrasArte" }); }
  };

  static async buscarPreferênciasObraArte(request, response) {
    try {
      const id_obra_arte = request.params.id_obra_arte;
      const preferências = await Preferência.find({ where: { obra_arte: { id: id_obra_arte } },
        relations: ["patrocinador", "patrocinador.usuário", "obra_arte"]});
      return response.json(preferências);
    } catch (error) { return response.status(500).json(
      { erro: "Erro BD : buscarPreferênciasObraArte" }); }
  };
};
