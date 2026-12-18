import { Route, BrowserRouter, Routes } from "react-router-dom";
import RotasUsuárioLogado from "./rotas-usuário-logado";
import LogarUsuário from "../páginas/usuário/logar-usuário";
import CadastrarUsuário from "../páginas/usuário/cadastrar-usuário";
import PáginaInicial from "../páginas/usuário/página-inicial";
import CadastrarArtista from "../páginas/artista/cadastrar-artista";
import RecuperarAcesso from "../páginas/usuário/recuperar-acesso";
import CadastrarPatrocinador from "../páginas/patrocinador/cadastrar-patrocinador";
import { ProvedorArtista } from "../contextos/contexto-artista";
import { ProvedorPatrocinador } from "../contextos/contexto-patrocinador";
import RotasArtista from "./rotas-artista"
import RotasPatrocinador from "./rotas-patrocinador"
import AdministrarObrasArte from "../páginas/artista/administrar-obras-arte";
import CadastrarObraArte from "../páginas/artista/cadastrar-obra-arte";
import AdministrarPreferências from "../páginas/patrocinador/administrar-preferências";
import CadastrarPreferência from "../páginas/patrocinador/cadastrar-preferência";
import PesquisarObrasArte from "../páginas/patrocinador/pesquisar-obras-arte";
import ConsultarObraArte from "../páginas/patrocinador/consultar-obra-arte";
import PesquisarPreferências from "../páginas/artista/pesquisar-preferências";
import ConsultarPreferência from "../páginas/artista/consultar-preferência";
import ConsultarPatrocinador from "../páginas/artista/consultar-patrocinador";
import ConsultarArtista from "../páginas/patrocinador/consultar-artista";

export default function Rotas() {
    return (
    <BrowserRouter>
        <Routes>
        <Route element={<LogarUsuário/>} path="/"/>
        <Route element={<CadastrarUsuário/>} path="criar-usuario"/>
        <Route element={<RecuperarAcesso/>} path="recuperar-acesso"/>
        <Route element={<RotasUsuárioLogado/>}>
            <Route element={<PáginaInicial/>} path="pagina-inicial"/>
            <Route element={<CadastrarUsuário/>} path="atualizar-usuario"/>
            <Route element={<ProvedorArtista><RotasArtista/></ProvedorArtista>}>
                <Route element={<CadastrarArtista/>} path="cadastrar-artista"/>
                <Route element={<AdministrarObrasArte/>} path="administrar-obras-arte"/>
                <Route element={<CadastrarObraArte/>} path="cadastrar-obra-arte"/>
                <Route element={<PesquisarPreferências/>} path="pesquisar-preferencias"/>
                <Route element={<ConsultarPreferência/>} path="consultar-preferencia"/>
                <Route element={<ConsultarPatrocinador/>} path="consultar-patrocinador-preferenciado"/>
            </Route>
            <Route element={<ProvedorPatrocinador><RotasPatrocinador/></ProvedorPatrocinador>}>
                <Route element={<CadastrarPatrocinador/>} path="cadastrar-patrocinador"/>
                <Route element={<AdministrarPreferências/>} path="administrar-preferencias"/>
                <Route element={<CadastrarPreferência/>} path="cadastrar-preferencia"/>
                <Route element={<PesquisarObrasArte/>} path="pesquisar-obras-arte"/>
                <Route element={<ConsultarObraArte/>} path="consultar-obra-arte"/>
                <Route element={<ConsultarArtista/>} path="consultar-artista-proponente"/>
            </Route>
        </Route>
        </Routes>
    </BrowserRouter>
    );
};