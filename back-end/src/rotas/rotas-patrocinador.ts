import { Router } from "express";

import verificarToken from "../middlewares/verificar-token";
import verificarErroConteúdoToken from "../middlewares/verificar-erro-conteúdo-token";
import verificarPerfilPatrocinador from "../middlewares/verificar-perfil-patrocinador";
import ServiçosPatrocinador from "../serviços/serviços-patrocinador";

const RotasPatrocinador = Router();
export default RotasPatrocinador;

RotasPatrocinador.post("/", ServiçosPatrocinador.cadastrarPatrocinador);
RotasPatrocinador.patch("/", verificarToken, verificarPerfilPatrocinador, ServiçosPatrocinador.atualizarPatrocinador);
RotasPatrocinador.get("/:cpf", verificarToken, verificarPerfilPatrocinador, ServiçosPatrocinador.buscarPatrocinador);

RotasPatrocinador.post("/preferencias/", verificarToken, verificarPerfilPatrocinador, 
    ServiçosPatrocinador.cadastrarPreferência);
RotasPatrocinador.delete("/preferencias/:id", verificarToken, verificarPerfilPatrocinador, 
    ServiçosPatrocinador.removerPreferência);
RotasPatrocinador.get("/preferencias/patrocinador/:cpf", verificarToken, verificarPerfilPatrocinador, 
    verificarErroConteúdoToken, ServiçosPatrocinador.buscarPreferênciasPatrocinador);
RotasPatrocinador.get("/preferencias/obras-arte/", verificarToken, verificarPerfilPatrocinador,     
    ServiçosPatrocinador.buscarObrasArte);