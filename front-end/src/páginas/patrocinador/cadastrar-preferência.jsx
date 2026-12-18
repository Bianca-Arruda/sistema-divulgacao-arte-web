import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Checkbox } from "primereact/checkbox";
import { Divider } from "primereact/divider";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Toast } from "primereact/toast";

import ContextoUsuário from "../../contextos/contexto-usuário";
import ContextoPatrocinador from "../../contextos/contexto-patrocinador";
import { serviçoCadastrarPreferência, serviçoRemoverPreferência } from "../../serviços/serviços-patrocinador";
import mostrarToast from "../../utilitários/mostrar-toast";
import { MostrarMensagemErro, checarListaVazia, validarCamposObrigatórios }
 from "../../utilitários/validações";
import { estilizarBotão, estilizarBotãoRetornar, estilizarBotãoRemover, estilizarCard, 
 estilizarCheckbox, estilizarDivCampo, estilizarDivider, estilizarFlex, estilizarInlineFlex, 
 estilizarInputText, estilizarInputTextarea, estilizarLabel } from "../../utilitários/estilos";

export default function CadastrarPreferência() {
    const referênciaToast = useRef(null);
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { preferênciaConsultada, obraArteSelecionada,  
        setObraArtePreferência, setObraArteConsultada } = useContext(ContextoPatrocinador);
    const [dados, setDados] = useState({ id_obra_arte: obraArteSelecionada?.id || "",
    interesse_compra: preferênciaConsultada?.interesse_compra || "",
    motivo_interesse: preferênciaConsultada?.motivo_interesse || "" });
    const [erros, setErros] = useState({});
    const navegar = useNavigate();
 
    function alterarEstado(event) {
        const chave = event.target.name || event.value;
        let valor = event.target.value || event.checked;
        setDados({ ...dados, [chave]: valor });
    };
 
    function validarCampos() {
        const { motivo_interesse } = dados;
        let errosCamposObrigatórios = validarCamposObrigatórios({ motivo_interesse });
        setErros(errosCamposObrigatórios);
        return checarListaVazia(errosCamposObrigatórios);
    };

    function obraArteLabel() {
        if (preferênciaConsultada?.título_obra_arte || obraArteSelecionada)
           return "Obra de Arte Selecionada*:";
        else return "Selecione uma Obra de Arte*:";
    };

    function pesquisarObrasArte() { navegar("../pesquisar-obras-arte"); };
      
    function retornarAdministrarPreferências() { navegar("../administrar-preferencias"); };

    async function cadastrarPreferência() {
        if (validarCampos()) {
            try {
                await serviçoCadastrarPreferência({ ...dados, cpf: usuárioLogado.cpf });
                mostrarToast(referênciaToast, "Preferência cadastrada com sucesso!", "sucesso");
            } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "erro"); }
        }
      };
      
      
    async function removerPreferência() {
        try {
            await serviçoRemoverPreferência(preferênciaConsultada.id);
            mostrarToast(referênciaToast, "Preferência removida com sucesso!", "sucesso");
        } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "erro"); }
    };

    function BotõesAções() {
        if (preferênciaConsultada) {
            return (
                <div className={estilizarInlineFlex()}>
                    <Button className={estilizarBotãoRetornar()} label="Retornar" 
                        onClick={retornarAdministrarPreferências}/>
                    <Button className={estilizarBotãoRemover()} label="Remover" onClick={removerPreferência}/>
                    <Button className={estilizarBotão() } label="Obra de Arte" onClick={consultarObraArtePreferência}/>
                </div>
          );
        } else {
            return (
                <div className={estilizarInlineFlex()}>
                    <Button className={estilizarBotãoRetornar()} label="Retornar" 
                        onClick={retornarAdministrarPreferências}/>
                    <Button className={estilizarBotão()} label="Cadastrar" onClick={cadastrarPreferência}/>
                </div>
            );
        }
      };

    function títuloFormulário() {
            if (preferênciaConsultada) return "Alterar Preferência";
            else return "Cadastrar Preferência";
    };
      
    function ObraArteInputText() {
        if (obraArteSelecionada?.título) {
            return <InputText name="título_obra_arte"
                className={estilizarInputText(erros.título_obra_arte, 400, usuárioLogado.cor_tema)}
                value={obraArteSelecionada?.título} disabled/>
        } else if (preferênciaConsultada?.obra_arte?.título) {
            return <InputText name="título_obra_arte"
                className={estilizarInputText(erros.título_obra_arte, 400, usuárioLogado.cor_tema)}
                value={preferênciaConsultada?.obra_arte?.título} disabled/>
        } else return null;
    };

    function BotãoSelecionar() {
        if (!obraArteSelecionada && !preferênciaConsultada) {
          return <Button className={estilizarBotão()} label="Selecionar" onClick={pesquisarObrasArte}/>
        } else if (obraArteSelecionada) {
          return <Button className={estilizarBotão()} label="Substituir" onClick={pesquisarObrasArte}/>;
        } else return null;
    };

    function consultarObraArtePreferência() {
        setObraArteConsultada(null);
        setObraArtePreferência(preferênciaConsultada?.obra_arte);
        navegar("../consultar-obra-arte");
    };

    return (
        <div className={estilizarFlex()}>
            <Toast ref={referênciaToast} onHide={retornarAdministrarPreferências} position="bottom-center"/>
            <Card title={títuloFormulário()} className={estilizarCard(usuárioLogado.cor_tema)}>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>{obraArteLabel()}</label>
                    <BotãoSelecionar/>
                    <ObraArteInputText/>
                    <MostrarMensagemErro mensagem={erros.id}/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Interesse em Comprar*:</label>
                    <Checkbox name="interesse_compra" checked={dados.interesse_compra}
                        className={estilizarCheckbox()} onChange={alterarEstado} autoResize/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Motivo de Interesse*:</label>
                    <InputTextarea name="motivo_interesse" value={dados.motivo_interesse}
                        className={estilizarInputTextarea(erros.detalhamento, usuárioLogado.cor_tema)} 
                        onChange={alterarEstado} autoResize cols={40}/>
                    <MostrarMensagemErro mensagem={erros.motivo_interesse}/>
                </div>
                    <Divider className={estilizarDivider()}/>
                    <BotõesAções/>
            </Card>
        </div>
    );
}