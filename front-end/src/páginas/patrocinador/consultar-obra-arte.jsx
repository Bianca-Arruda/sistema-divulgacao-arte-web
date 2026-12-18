import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Checkbox } from "primereact/checkbox";
import { Divider } from "primereact/divider";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";

import ContextoUsuário from "../../contextos/contexto-usuário";
import ContextoPatrocinador from "../../contextos/contexto-patrocinador";
import {  estilizarBotão, estilizarBotãoRetornar, estilizarCard, estilizarCheckbox, estilizarDivCampo, 
 estilizarDivider, estilizarFlex, estilizarInlineFlex, estilizarInputText, estilizarLabel }
 from "../../utilitários/estilos";

 export default function ConsultarObraArte() {
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { obraArteConsultada, obraArtePreferência, setArtistaProponente } = useContext(ContextoPatrocinador);
    const dados = { 
        nome_artista: obraArteConsultada?.artista?.usuário?.nome
            || obraArtePreferência?.artista?.usuário?.nome,
        título: obraArteConsultada?.título || obraArtePreferência?.título,
        tipo: obraArteConsultada?.tipo || obraArtePreferência?.tipo,
        técnica: obraArteConsultada?.técnica || obraArtePreferência?.técnica,
        data_criação: obraArteConsultada?.data_criação || obraArtePreferência?.data_criação,
        detalhamento: obraArteConsultada?.detalhamento || obraArtePreferência?.detalhamento,
        disponível_venda: obraArteConsultada?.disponível_venda
            || obraArtePreferência?.disponível_venda,
        finalidade: obraArteConsultada?.finalidade || obraArtePreferência?.finalidade };
    const navegar = useNavigate();

    function retornar() { 
        if (obraArteConsultada) navegar("../pesquisar-obras-arte");
        else if (obraArtePreferência) navegar("../cadastrar-preferencia");
    };

    function consultarArtistaProponente() {
        if (obraArteConsultada) setArtistaProponente(obraArteConsultada.artista);
        else setArtistaProponente(obraArtePreferência.artista);
        navegar("../consultar-artista-proponente");
    };

    return (
        <div className={estilizarFlex()}>
            <Card title="Consultar Obra de Arte" className={estilizarCard(usuárioLogado.cor_tema)}>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Artista*:</label>
                    <InputText name="nome_artista"
                        className={estilizarInputText(null, 400, usuárioLogado.cor_tema)}
                        value={dados.nome_artista} disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Título*:</label>
                    <InputText name="título" className={estilizarInputText(null, 400, usuárioLogado.cor_tema)}
                        value={dados.título} disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Tipo*:</label>
                    <InputText name="tipo"
                    className={estilizarInputText(null, 200, usuárioLogado.cor_tema)}
                    value={dados.tipo} disabled/>
                </div>    
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Técnica*:</label>
                    <InputText name="técnica"
                        className={estilizarInputText(null, 350, usuárioLogado.cor_tema)}
                    value={dados.técnica} disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Data de Criação*:</label>
                    <InputText name="data_criação" type="date" value={dados.data_criação} 
                        className={estilizarInputText(null, usuárioLogado.cor_tema)} disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Detalhamento*:</label>
                    <InputTextarea name="descrição" value={dados.detalhamento}
                        className={estilizarInputText(null, 400, usuárioLogado.cor_tema)} autoResize disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Disponível para Venda*:</label>
                    <Checkbox name="disponível_venda" checked={dados.disponível_venda}
                        className={estilizarCheckbox(null)} autoResize disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Finalidade*:</label>
                    <InputText name="finalidade"
                        className={estilizarInputText(null, 100, usuárioLogado.cor_tema)}
                        value={dados.finalidade} autoResize disabled/>
                </div>   
                <Divider className={estilizarDivider()}/>
                <div className={estilizarInlineFlex()}>
                    <Button className={estilizarBotãoRetornar()} label="Retornar" onClick={retornar}/>
                    <Button className={estilizarBotão()} label="Artista" onClick={consultarArtistaProponente}/>
                </div>
            </Card>
        </div>
    );
}