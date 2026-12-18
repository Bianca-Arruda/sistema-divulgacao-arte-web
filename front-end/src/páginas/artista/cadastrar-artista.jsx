import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Divider } from "primereact/divider";
import { Dropdown } from "primereact/dropdown";
import { Toast } from "primereact/toast";
import ContextoUsuário from "../../contextos/contexto-usuário";
import { serviçoAtualizarArtista, serviçoCadastrarArtista, serviçoBuscarArtista }
from "../../serviços/serviços-artista";
import mostrarToast from "../../utilitários/mostrar-toast";
import { MostrarMensagemErro, checarListaVazia, validarCamposObrigatórios }
  from "../../utilitários/validações";
import {estilizarBotão, estilizarBotãoRetornar, estilizarCard, estilizarDivCampo, estilizarDivider, 
  estilizarDropdown, estilizarFlex, estilizarInlineFlex, estilizarLabel }
  from "../../utilitários/estilos";
export default function CadastrarArtista() {
  const referênciaToast = useRef(null);
  const { usuárioLogado, setUsuárioLogado } = useContext(ContextoUsuário);
  const [dados, setDados] = useState({ formação: "", estilo: "" });
  const [erros, setErros] = useState({});
  const [cpfExistente, setCpfExistente] = useState(false);
  const navegar = useNavigate();
  const opçõesFormação = [{ label: "Autodidata", value: "autodidata" },
  { label: "Acadêmica", value: "acadêmica" }];
  const opçõesEstilo = [{ label: "Abstrato", value: "abstrato" },
    { label: "Realista", value: "realista" },
    { label: "Surrealista", value: "surrealista" },
    { label: "Contemporâneo", value: "contemporâneo" }];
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
    if (usuárioLogado?.cadastrado) return "Alterar Artista";
    else return "Cadastrar Artista";
  };
  async function cadastrarArtista() {
    if (validarCampos()) {
      try {
        const response = await serviçoCadastrarArtista({ ...dados, usuário_info: usuárioLogado,
          formação: dados.formação, estilo: dados.estilo});
        if (response.data)
          setUsuárioLogado(usuário => ({ ...usuário, status: response.data.status,
            token: response.data.token }));
        mostrarToast(referênciaToast, "Artista cadastrado com sucesso!", "sucesso");
      } catch (error) {
        setCpfExistente(true);
        mostrarToast(referênciaToast, error.response.data.erro, "erro"); 
      }
    }
  };
  async function atualizarArtista() {
    if (validarCampos()) {
      try {
        const response = await serviçoAtualizarArtista({ ...dados, cpf: usuárioLogado.cpf });
        if (response) mostrarToast(referênciaToast, "Artista atualizado com sucesso!", "sucesso");
      } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "erro"); }
    }
  };

  function labelBotãoSalvar() {
    if (usuárioLogado?.cadastrado) return "Alterar";
    else return "Cadastrar";
  };
  function açãoBotãoSalvar() {
    if (usuárioLogado?.cadastrado) atualizarArtista();
    else cadastrarArtista();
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
    async function buscarDadosArtista() {
      try {
        const response = await serviçoBuscarArtista(usuárioLogado.cpf);
        if (!desmontado && response.data) {
          setDados(dados => ({ ...dados, formação: response.data.formação,
            estilo: response.data.estilo}));
        }
      } catch (error) {
        const erro = error.response.data.erro;
        if (erro) mostrarToast(referênciaToast, erro, "erro");
      }
    }
    if (usuárioLogado?.cadastrado) buscarDadosArtista();
    return () => desmontado = true;
  }, [usuárioLogado?.cadastrado, usuárioLogado.cpf]); 
  return (
    <div className={estilizarFlex()}>
    <Toast ref={referênciaToast} onHide={redirecionar} position="bottom-center"/>
    <Card title={títuloFormulário()} className={estilizarCard(usuárioLogado.cor_tema)}>
      <div className={estilizarDivCampo()}>
        <label className={estilizarLabel(usuárioLogado.cor_tema)}>Formação*:</label>
        <Dropdown name="formação"
            className={estilizarDropdown(erros.formação, usuárioLogado.cor_tema)}
            value={dados.formação} options={opçõesFormação} onChange={alterarEstado} 
            placeholder="-- Selecione --"/>        
        <MostrarMensagemErro mensagem={erros.formação}/>
      </div>
      <div className={estilizarDivCampo()}>
        <label className={estilizarLabel(usuárioLogado.cor_tema)}>Estilo*:</label>
        <Dropdown name="estilo"
            className={estilizarDropdown(erros.estilo, usuárioLogado.cor_tema)}
            value={dados.estilo} options={opçõesEstilo} onChange={alterarEstado} 
            placeholder="-- Selecione --"/>        
        <MostrarMensagemErro mensagem={erros.estilo}/>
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