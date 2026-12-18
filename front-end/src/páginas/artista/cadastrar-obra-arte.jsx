import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Checkbox } from "primereact/checkbox";
import { Divider } from "primereact/divider";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Toast } from "primereact/toast";

import ContextoUsuário from "../../contextos/contexto-usuário";
import ContextoArtista from "../../contextos/contexto-artista";
import { serviçoAlterarObraArte, serviçoCadastrarObraArte, serviçoRemoverObraArte, 
serviçoBuscarTécnicasObrasArte } from "../../serviços/serviços-artista";
import mostrarToast from "../../utilitários/mostrar-toast";
import { MostrarMensagemErro, checarListaVazia, validarCamposObrigatórios }
from "../../utilitários/validações";

import { estilizarBotão, estilizarBotãoRemover, estilizarBotãoRetornar, estilizarCard, 
    estilizarCheckbox, estilizarDivCampo, estilizarDivider, estilizarDropdown, estilizarFlex, 
    estilizarInlineFlex, estilizarInputText, estilizarInputTextarea, estilizarLabel }
    from "../../utilitários/estilos";

export default function CadastrarObraArte() {
    
    const referênciaToast = useRef(null);
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { obraArteConsultada } = useContext(ContextoArtista);
    const [dados, setDados] = useState({ título: obraArteConsultada?.título || "",
        tipo: obraArteConsultada?.tipo || "",
        técnica: obraArteConsultada?.técnica || "",
        data_criação: obraArteConsultada?.data_criação || "",
        detalhamento: obraArteConsultada?.detalhamento || "",
        disponível_venda: obraArteConsultada?.disponível_venda || "",
        finalidade: obraArteConsultada?.finalidade || "" });
    const [listaTécnicas, setListaTécnicas] = useState([]);
    const [erros, setErros] = useState({});
    const navegar = useNavigate();
    const opçõesTipo = [{ label: "Pintura", value: "pintura" },
        { label: "Escultura", value: "escultura" }];
    const opçõesFinalidade = [{ label: "Exposição", value: "exposição" },
        { label: "Leilão", value: "leilão" },
        { label: "Acervo Privado", value: "acervo privado" }];
    
    function alterarEstado(event) {
        const chave = event.target.name || event.value;
        let valor = event.target.value || event.checked;
        setDados({ ...dados, [chave]: valor });
    };
    
    function validarCampos() {
        const { título, tipo, técnica, data_criação, detalhamento } = dados;
        let errosCamposObrigatórios = validarCamposObrigatórios({ título, tipo, técnica, 
            data_criação, detalhamento });
        setErros(errosCamposObrigatórios);
        return checarListaVazia(errosCamposObrigatórios);
    };

    function retornarAdministrarObrasArte() { navegar("../administrar-obras-arte"); };
    
    async function CadastrarObraArte() {
      if (validarCampos()) {
        try {
          await serviçoCadastrarObraArte({ ...dados, cpf: usuárioLogado.cpf });
          mostrarToast(referênciaToast, "Obra de arte cadastrada com sucesso!", "sucesso");
        } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "error"); }
      }
    };
    async function alterarObraArte() {
        if (validarCampos()) {
            try {
                await serviçoAlterarObraArte({ ...dados, id: obraArteConsultada.id });
                mostrarToast(referênciaToast, "Obra de arte alterada com sucesso!", "sucesso");
            } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "error"); }
        }
    };
    
    async function removerObraArte() {
        try {
            await serviçoRemoverObraArte(obraArteConsultada.id);
            mostrarToast(referênciaToast, "Obra de arte excluída com sucesso!", "sucesso");
        } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "error"); }
    };
    
    function BotõesAções() {
        if (obraArteConsultada) {
            return (
                <div className={estilizarInlineFlex()}>
                    <Button className={estilizarBotãoRetornar()} label="Retornar" 
                        onClick={retornarAdministrarObrasArte}/>
                    <Button className={estilizarBotãoRemover()} label="Remover" onClick={removerObraArte}/>
                    <Button className={estilizarBotão()} label="Alterar" onClick={alterarObraArte}/>
                     <Button className={estilizarBotão()} label="Preferências" onClick={mostrarPreferências}/>
                </div>
            );
        } else {
          return (
            <div className={estilizarInlineFlex()}>
                <Button className={estilizarBotãoRetornar()} label="Retornar" 
                    onClick={retornarAdministrarObrasArte}/>
                <Button className={estilizarBotão()} label="Cadastrar" onClick={CadastrarObraArte}/>
            </div>
          );
        }
      };
      
    function títuloFormulário() {
        if (obraArteConsultada) return "Alterar Obra de Arte";
        else return "Cadastrar Obra de Arte";
    };

    function mostrarPreferências() { navegar("../pesquisar-preferencias"); };

    useEffect(() => {
        async function buscarTécnicasObrasArte() {
          try {
            const response = await serviçoBuscarTécnicasObrasArte();
            if (response.data) setListaTécnicas(response.data);
          } catch (error) {
            const erro = error.response.data.erro;
            if (erro) mostrarToast(referênciaToast, erro, "error"); }
        }
        buscarTécnicasObrasArte();
      }, [])
      
    return (
        <div className={estilizarFlex()}>
            <Toast ref={referênciaToast} onHide={retornarAdministrarObrasArte} position="bottom-center"/>
            <Card title={títuloFormulário()} className={estilizarCard(usuárioLogado.cor_tema)}>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Título*:</label>
                    <InputText name="título"
                        className={estilizarInputText(erros.título, 400, usuárioLogado.cor_tema)}
                        value={dados.título} onChange={alterarEstado}/>
                    <MostrarMensagemErro mensagem={erros.título}/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Tipo*:</label>
                    <Dropdown name="tipo"
                        className={estilizarDropdown(erros.tipo, usuárioLogado.cor_tema)}
                        value={dados.tipo} options={opçõesTipo} onChange={alterarEstado} 
                        placeholder="-- Selecione --"/>
                    <MostrarMensagemErro mensagem={erros.tipo}/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>
                        Técnicas Cadastradas:</label>
                    <Dropdown name="técnica" placeholder="-- Selecione --" showClear
                        className={estilizarDropdown(erros.técnica, usuárioLogado.cor_tema)} filter
                        options={listaTécnicas} onChange={alterarEstado}
                        emptyMessage={"Nenhuma técnica cadastrada."}/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Técnica*:</label>
                    <InputText name="técnica"
                        className={estilizarInputText(erros.técnica, 200, usuárioLogado.cor_tema)}
                        value={dados.técnica} onChange={alterarEstado}/>
                    <MostrarMensagemErro mensagem={erros.técnica}/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Data de Criação*:</label>
                    <InputText name="data_criação" type="date" value={dados.data_criação} 
                        className={estilizarInputText(erros.data_criação, usuárioLogado.cor_tema)}
                        onChange={alterarEstado}/>
                    <MostrarMensagemErro mensagem={erros.data_criação}/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Detalhamento*:</label>
                    <InputTextarea name="detalhamento" value={dados.detalhamento}
                        className={estilizarInputTextarea(erros.detalhamento, usuárioLogado.cor_tema)} 
                        onChange={alterarEstado} autoResize cols={40}/>
                    <MostrarMensagemErro mensagem={erros.detalhamento}/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Disponível para Venda*:</label>
                    <Checkbox name="disponível_venda" checked={dados.disponível_venda}
                        className={estilizarCheckbox()} onChange={alterarEstado} autoResize/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Finalidade*:</label>
                    <Dropdown name="finalidade"
                        className={estilizarDropdown(erros.finalidade, usuárioLogado.cor_tema)}
                        value={dados.finalidade} options={opçõesFinalidade} onChange={alterarEstado} 
                        placeholder="-- Selecione --"/>
                    <MostrarMensagemErro mensagem={erros.finalidade}/>
                </div>
                <Divider className={estilizarDivider()}/>
                <BotõesAções/>
            </Card>
        </div>
    );
}