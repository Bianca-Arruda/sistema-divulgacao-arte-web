import { Router } from "express";

import verificarToken from "../middlewares/verificar-token";
import verificarErroConteúdoToken from "../middlewares/verificar-erro-conteúdo-token";
import verificarPerfilArtista from "../middlewares/verificar-perfil-artista";
import ServiçosArtista from "../serviços/serviços-artista";

const RotasArtista = Router();
export default RotasArtista;

RotasArtista.post("/", ServiçosArtista.cadastrarArtista);
RotasArtista.get("/:cpf", verificarToken, verificarPerfilArtista,   
   ServiçosArtista.buscarArtista);
RotasArtista.patch("/", verificarToken, verificarPerfilArtista, 
   ServiçosArtista.atualizarArtista);

RotasArtista.post("/obras-arte", verificarToken, verificarPerfilArtista, 
   ServiçosArtista.cadastrarObraArte);
RotasArtista.patch("/obras-arte", verificarToken, verificarPerfilArtista, 
   ServiçosArtista.alterarObraArte);
RotasArtista.delete("/obras-arte/:id", verificarToken, verificarPerfilArtista, 
   ServiçosArtista.removerObraArte);
RotasArtista.get("/obras-arte/artista/:cpf", verificarToken, verificarPerfilArtista, 
   verificarErroConteúdoToken, ServiçosArtista.buscarObrasArteArtista);
RotasArtista.get("/obras-arte/tecnicas", verificarToken, verificarPerfilArtista, 
   ServiçosArtista.buscarTécnicasObrasArte);
RotasArtista.get("/preferencias/:id_obra_arte", verificarToken, verificarPerfilArtista,
   ServiçosArtista.buscarPreferênciasObraArte);