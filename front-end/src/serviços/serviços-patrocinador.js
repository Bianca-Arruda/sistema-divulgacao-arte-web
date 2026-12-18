import servidor from "./servidor";

export function serviçoCadastrarPatrocinador(patrocinador) { return servidor.post("/patrocinadores", patrocinador); };
export function serviçoAtualizarPatrocinador(patrocinador) { return servidor.patch("/patrocinadores", patrocinador); };
export function serviçoBuscarPatrocinador(cpf) { return servidor.get(`/patrocinadores/${cpf}`); };
export function serviçoCadastrarPreferência(preferência) {
    return servidor.post("/patrocinadores/preferencias", preferência); };
export function serviçoRemoverPreferência(id) { return servidor.delete(`/patrocinadores/preferencias/${id}`); };
export function serviçoBuscarPreferênciasPatrocinador(cpf) {
    return servidor.get(`/patrocinadores/preferencias/patrocinador/${cpf}`); };
export function serviçoBuscarObrasArte() { return servidor.get("/patrocinadores/preferencias/obras-arte"); }