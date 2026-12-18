import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Divider } from "primereact/divider";
import { Dropdown } from "primereact/dropdown";
import { InputMask } from "primereact/inputmask";
import { InputNumber } from 'primereact/inputnumber';
import { Toast } from "primereact/toast";

import ContextoUsuário from "../../contextos/contexto-usuário";
import { TELEFONE_MÁSCARA } from "../../utilitários/máscaras";
import { serviçoAtualizarPatrocinador, serviçoCadastrarPatrocinador, serviçoBuscarPatrocinador }
 from "../../serviços/serviços-patrocinador";
import mostrarToast from "../../utilitários/mostrar-toast";
import { MostrarMensagemErro, checarListaVazia, validarCamposObrigatórios }
  from "../../utilitários/validações";
import { TAMANHOS, estilizarBotão, estilizarBotãoRetornar, estilizarCard, estilizarDivCampo, 
  estilizarDivider, estilizarDropdown, estilizarFlex, estilizarInlineFlex, estilizarInputMask,   
  estilizarLabel } from "../../utilitários/estilos";

export default function CadastrarPatrocinador() {

    const referênciaToast = useRef(null);
    const { usuárioLogado, setUsuárioLogado } = useContext(ContextoUsuário);
    const [dados, setDados] = useState({ categoria: "", orçamento: "", telefone: "" });
    const [erros, setErros] = useState({});
    const [cpfExistente, setCpfExistente] = useState(false);
    const navegar = useNavigate();
    const opçõesCategoria = [
      { label: "Pessoa", value: "pessoa" },
      { label: "Empresa", value: "empresa" },
      { label: "Governo", value: "governo" }];
    
    function alterarEstado(event) {
        const chave = event.target.name || event.value;
        const valor = event.target.value;
        setDados({ ...dados, [chave]: valor });
    };
    
    function validarCampos() {
        let errosCamposObrigatórios;
        errosCamposObrigatórios = validarCamposObrigatórios(dados);
        setErros(errosCamposObrigatórios);
        return checarListaVazia(errosCamposObrigatórios);
    };
    
    function títuloFormulário() {
        if (usuárioLogado?.cadastrado) return "Alterar Patrocinador";
        else return "Cadastrar Patrocinador";
    };
    
    async function CadastrarPatrocinador() {
      if (validarCampos()) {
        try {
          const response = await serviçoCadastrarPatrocinador({ ...dados, usuário_info: usuárioLogado,
            categoria: dados.categoria, orçamento: dados.orçamento, telefone: dados.telefone });
          if (response.data)
            setUsuárioLogado(usuário => ({ ...usuário, status: response.data.status,
              token: response.data.token }));
          mostrarToast(referênciaToast, "Patrocinador cadastrado com sucesso!", "sucesso");
        } catch (error) {
          setCpfExistente(true);
          mostrarToast(referênciaToast, error.response.data.erro, "erro"); 
        }
      }
    };
    
    async function atualizarPatrocinador() {
      if (validarCampos()) {
        try {
          const response = await serviçoAtualizarPatrocinador({ ...dados, cpf: usuárioLogado.cpf });
          if (response) mostrarToast(referênciaToast, "Patrocinador atualizado com sucesso!", "sucesso");
        } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "erro"); }
      }
    };
    
    function labelBotãoSalvar() {
      if (usuárioLogado?.cadastrado) return "Alterar";
      else return "Cadastrar";
    };
    
    function açãoBotãoSalvar() {
      if (usuárioLogado?.cadastrado) atualizarPatrocinador();
      else CadastrarPatrocinador();
    };
    
    function redirecionar() {
        if (cpfExistente) {
          setUsuárioLogado(null);
          navegar("/criar-usuario");
        } else {
          setUsuárioLogado(usuárioLogado => ({ ...usuárioLogado, cadastrado: true }));
          navegar("/pagina-inicial");
        }
      };
      
    useEffect(() => {
        let desmontado = false;
        async function buscarDadosPatrocinador() {
            try {
                const response = await serviçoBuscarPatrocinador(usuárioLogado.cpf);
                if (!desmontado && response.data) {
                    setDados(dados => ({ ...dados, categoria: response.data.categoria,
                        orçamento: response.data.orçamento,telefone: response.data.telefone }));
                }
            } catch (error) {
                const erro = error.response.data.erro;
                if (erro) mostrarToast(referênciaToast, erro, "erro");
            }
        }
        if (usuárioLogado?.cadastrado) buscarDadosPatrocinador();
        return () => desmontado = true;
    }, [usuárioLogado?.cadastrado, usuárioLogado.cpf]);
    
    return (
        <div className={estilizarFlex()}>
        <Toast ref={referênciaToast} onHide={redirecionar} position="bottom-center"/>
        <Card title={títuloFormulário()} className={estilizarCard(usuárioLogado.cor_tema)}>
            <div className={estilizarDivCampo()}>
                <label className={estilizarLabel(usuárioLogado.cor_tema)}>Categoria*:</label>
                <Dropdown name="categoria" className={estilizarDropdown(erros.categoria, usuárioLogado.cor_tema)}
                    value={dados.categoria} options={opçõesCategoria} onChange={alterarEstado}
                    placeholder="-- Selecione --"/>        
                <MostrarMensagemErro mensagem={erros.categoria}/>
            </div>
            <div className={estilizarDivCampo()}>
                <label className={estilizarLabel(usuárioLogado.cor_tema)}>Orçamento*:</label>
                <InputNumber name="orçamento" onValueChange={alterarEstado}
                  className={estilizarInputMask(erros.orçamento, usuárioLogado.cor_tema)}
                  value={dados.orçamento}
                  mode="currency"
                  currency="BRL"
                  locale="pt-BR"
                  min={0}
                  step={500}
                  showButtons/>
                <MostrarMensagemErro mensagem={erros.orçamento}/>
            </div>
            <div className={estilizarDivCampo()}>
                <label className={estilizarLabel(usuárioLogado.cor_tema)}>Telefone*:</label>
                <InputMask name="telefone" autoClear size={TAMANHOS.TELEFONE} onChange={alterarEstado}
                    className={estilizarInputMask(erros.telefone, usuárioLogado.cor_tema)} 
                    mask={TELEFONE_MÁSCARA} value={dados.telefone}/>
                <MostrarMensagemErro mensagem={erros.telefone}/>
            </div>
            <Divider className={estilizarDivider(dados.cor_tema)}/>
            <div className={estilizarInlineFlex()}>
                <Button className={estilizarBotãoRetornar()} label="Retornar" onClick={redirecionar} />
                <Button className={estilizarBotão()} label={labelBotãoSalvar()} onClick={açãoBotãoSalvar}/>
            </div>
            </Card>
        </div>
    );
};