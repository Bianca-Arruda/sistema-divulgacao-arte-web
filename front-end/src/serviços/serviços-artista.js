import servidor from "./servidor";

export function serviçoCadastrarArtista(artista) { return servidor.post("/artistas", artista); };
export function serviçoBuscarArtista(cpf) { return servidor.get(`/artistas/${cpf}`); };
export function serviçoAtualizarArtista(artista) { return servidor.patch("/artistas", artista); };
export function serviçoAtualizarPatrocinador(patrocinador) { return servidor.patch("/patrocinadores", patrocinador); };
export function serviçoCadastrarObraArte(obra_arte) { 
    return servidor.post("/artistas/obras-arte", obra_arte); };
export function serviçoAlterarObraArte(obra_arte) {
    return servidor.patch("/artistas/obras-arte", obra_arte); };
export function serviçoRemoverObraArte(id) {
    return servidor.delete(`/artistas/obras-arte/${id}`); };
export function serviçoBuscarObrasArteArtista(cpf) {
    return servidor.get(`/artistas/obras-arte/artista/${cpf}`); };
export function serviçoBuscarTécnicasObrasArte() {
    return servidor.get("/artistas/obras-arte/tecnicas"); };
export function serviçoBuscarPreferênciasObraArte(id_obra_arte) {
    return servidor.get(`/artistas/preferencias/${id_obra_arte}`); };