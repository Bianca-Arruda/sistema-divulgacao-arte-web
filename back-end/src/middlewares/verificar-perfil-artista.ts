import { Perfil } from "../entidades/usuário";

export default function verificarPerfilArtista(request, response, next) {
    if (request.perfil === Perfil.ARTISTA) return next();
    else return response.status(401).json({ erro: "Acesso não autorizado." });
};