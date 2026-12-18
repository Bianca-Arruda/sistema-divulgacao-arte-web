export default function formatarPerfil(perfil) {
  switch(perfil) {
    case "artista": return "Artista";
    case "patrocinador": return "Patrocinador";
    default: return;
  }
};