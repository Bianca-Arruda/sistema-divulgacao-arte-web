import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Divider } from "primereact/divider";
import { InputMask } from "primereact/inputmask";
import { InputText } from "primereact/inputtext";

import ContextoUsuário from "../../contextos/contexto-usuário";
import ContextoArtista from "../../contextos/contexto-artista";
import { TELEFONE_MÁSCARA } from "../../utilitários/máscaras";
import {TAMANHOS, estilizarBotãoRetornar, estilizarCard, estilizarDivCampo, estilizarDivider, 
estilizarFlex, estilizarInlineFlex, estilizarInputMask, estilizarInputText, estilizarLabel }
from "../../utilitários/estilos";

export default function ConsultarPatrocinador() {
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { patrocinadorPreferenciado } = useContext(ContextoArtista);
    const dados = { nome: patrocinadorPreferenciado?.usuário?.nome, 
        categoria: patrocinadorPreferenciado?.categoria,
        orçamento: patrocinadorPreferenciado?.orçamento,
        telefone: patrocinadorPreferenciado?.telefone };
    const navegar = useNavigate();
    
    function retornarConsultarPreferência() { navegar("../consultar-preferencia"); };
    
    return (
        <div className={estilizarFlex()}>
            <Card title="Consultar Patrocinador" className={estilizarCard(usuárioLogado.cor_tema)}>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Nome*:</label>
                    <InputText name="nome" className={estilizarInputText(null, 400, usuárioLogado.cor_tema)}
                        value={dados.nome} disabled/>
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Categoria*:</label>
                    <InputText name="categoria" className={estilizarInputText(null, 300, usuárioLogado.cor_tema)}
                        value={dados.categoria} disabled/>
                </div>
               
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(usuárioLogado.cor_tema)}>Orçamento*:</label>
                    <InputText 
                        name="orçamento" 
                        className={estilizarInputText(null, 200, usuárioLogado.cor_tema)}
                        value={Number(dados.orçamento).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        disabled
                    />
                </div>
                <div className={estilizarDivCampo()}>
                    <label className={estilizarLabel(dados.cor_tema)}>Telefone*:</label>
                    <InputMask name="telefone" autoClear size={TAMANHOS.TELEFONE} mask={TELEFONE_MÁSCARA}
                        className={estilizarInputMask(null, dados.cor_tema)} value={dados.telefone} disabled/>
                </div>
                <Divider className={estilizarDivider(dados.cor_tema)}/>
                <div className={estilizarInlineFlex()}>
                    <Button className={estilizarBotãoRetornar()} label="Retornar" 
                        onClick={retornarConsultarPreferência}/>
                </div>
            </Card>
        </div>
    );
};