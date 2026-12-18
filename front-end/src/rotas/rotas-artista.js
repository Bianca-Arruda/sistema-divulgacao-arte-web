import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import UsuárioContext from "../contextos/contexto-usuário";

export default function RotasArtista() {
    const { usuárioLogado  } = useContext(UsuárioContext);
    if (usuárioLogado.perfil === "artista") return <Outlet/>
    else return <Navigate to="/"/>;
}