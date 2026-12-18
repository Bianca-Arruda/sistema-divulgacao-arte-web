import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Divider } from "primereact/divider";
import { InputText } from "primereact/inputtext";

import ContextoUsuário from "../../contextos/contexto-usuário";
import ContextoPatrocinador from "../../contextos/contexto-patrocinador";
import { estilizarBotãoRetornar, estilizarCard, estilizarDivCampo, estilizarDivider, estilizarFlex,
  estilizarInlineFlex, estilizarInputText, estilizarLabel } from "../../utilitários/estilos";
 
export default function ConsultarArtista() {
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { artistaProponente } = useContext(ContextoPatrocinador);
    const dados = { nome_artista: artistaProponente?.usuário?.nome,
        formação: artistaProponente?.formação,
        estilo: artistaProponente?.estilo };
    const navegar = useNavigate();
    
    function retornarConsultarObraArte() { navegar("/consultar-obra-arte"); };
    
    return (
        <div className={estilizarFlex()}>
            <Card title="Consultar Artista" className={estilizarCard(usuárioLogado.cor_tema)}>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Artista*:</label>
                    <InputText name="nome_artista"
                        className={estilizarInputText(null, 400, usuárioLogado.cor_tema)}
                        value={dados.nome_artista} disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Formação*:</label>
                    <InputText name="formação"
                        className={estilizarInputText(null, 150, usuárioLogado.cor_tema)}
                        value={dados.formação} autoResize disabled/>    
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Estilo*:</label>
                    <InputText name="estilo"
                        className={estilizarInputText(null, 150, usuárioLogado.cor_tema)}
                        value={dados.estilo} autoResize disabled/>    
                </div>
                <Divider className={estilizarDivider(dados.cor_tema)}/>
                <div className={estilizarInlineFlex()}>
                    <Button className={estilizarBotãoRetornar()} label="Retornar" 
                     onClick={retornarConsultarObraArte}/>
                </div>
            </Card>
        </div>
    );
};