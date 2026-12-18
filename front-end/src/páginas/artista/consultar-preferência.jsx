import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Checkbox } from "primereact/checkbox";
import { Divider } from "primereact/divider";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";

import ContextoUsuário from "../../contextos/contexto-usuário";
import ContextoArtista from "../../contextos/contexto-artista";
import { estilizarBotão, estilizarBotãoRetornar, estilizarCard, estilizarCheckbox, 
estilizarDivCampo, estilizarDivider, estilizarFlex, estilizarInlineFlex, estilizarInputText, 
estilizarInputTextarea,estilizarLabel } from "../../utilitários/estilos";

export default function ConsultarPreferência() {
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { preferênciaConsultada, setPatrocinadorPreferenciado } = useContext(ContextoArtista);
    const dados = { nome_patrocinador: preferênciaConsultada?.patrocinador?.usuário?.nome,
        interesse_compra: preferênciaConsultada?.interesse_compra,
        motivo_interesse: preferênciaConsultada?.motivo_interesse,
        título_obra_arte: preferênciaConsultada?.obra_arte.título };
    const navegar = useNavigate();
    
    function retornarPesquisarPreferências() { navegar("../pesquisar-preferencias"); };
    
    function consultarPatrocinadorPreferenciado() {
        setPatrocinadorPreferenciado(preferênciaConsultada.patrocinador);
        navegar("../consultar-patrocinador-preferenciado");
    };
    
    return (
        <div className={estilizarFlex()}>
            <Card title="Consultar Preferência" className={estilizarCard(usuárioLogado.cor_tema)}>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Patrocinador*:</label>
                    <InputText name="nome_patrocinador"
                        className={estilizarInputText(null, 400, usuárioLogado.cor_tema)}
                        value={dados.nome_patrocinador} disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Interesse em Comprar*:</label>
                    <Checkbox name="interesse_compra" checked={dados.interesse_compra}
                        className={estilizarCheckbox()} autoResize disabled/>
                </div>
                
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Motivo de Interesse*:</label>
                    <InputTextarea name="motivo_interesse"
                        className={estilizarInputTextarea(null, usuárioLogado.cor_tema)}
                        value={dados.motivo_interesse}
                        autoResize
                        cols={40}
                        disabled
                    />
                </div>

                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Obra de Arte*</label>
                    <InputText name="título_obra_arte"
                        className={estilizarInputText(null, 400, usuárioLogado.cor_tema)}
                        value={dados.título_obra_arte} disabled/>
                </div>
                <Divider className={estilizarDivider()}/>
                <div className={estilizarInlineFlex()}>
                    <Button className={estilizarBotãoRetornar()} label="Retornar" 
                        onClick={retornarPesquisarPreferências}/>
                    <Button className={estilizarBotão()} label="Patrocinador" onClick={consultarPatrocinadorPreferenciado}/>
                </div>
            </Card>
        </div>
    );
}