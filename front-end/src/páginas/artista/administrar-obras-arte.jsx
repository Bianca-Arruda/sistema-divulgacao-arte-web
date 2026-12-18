import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Divider } from "primereact/divider";
import { Dropdown } from "primereact/dropdown";
import { TriStateCheckbox } from "primereact/tristatecheckbox";

import ContextoArtista from "../../contextos/contexto-artista";
import ContextoUsuário from "../../contextos/contexto-usuário";
import { serviçoBuscarObrasArteArtista } from "../../serviços/serviços-artista";
import mostrarToast from "../../utilitários/mostrar-toast";
import { TAMANHOS, estilizarBotão, estilizarBotãoRetornar, estilizarBotãoTabela, estilizarCard, 
  estilizarColunaConsultar, estilizarColumnHeader, estilizarDataTable, estilizarDataTablePaginator, 
  estilizarDivider, estilizarFilterMenu, estilizarFlex, estilizarTriStateCheckbox }
  from "../../utilitários/estilos";

export default function AdministrarObrasArte() {
  
    const referênciaToast = useRef(null);
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { obraArteConsultada, setObraArteConsultada } = useContext(ContextoArtista);
    const [listaObrasArte, setListaObrasArte] = useState([]);
    const navegar = useNavigate();
    const opçõesTipo = [{ label: "Pintura", value: "pintura" },
        { label: "Escultura", value: "escultura" }];
  
    function retornarPáginaInicial() { navegar("/pagina-inicial"); };
    
    function adicionarObraArte() {
        setObraArteConsultada(null);
        navegar("../cadastrar-obra-arte");
    };
    
    function ConsultarTemplate(obra_arte) {
        function consultar() {
            setObraArteConsultada(obra_arte);
            navegar("../cadastrar-obra-arte");
        };
        return (
            <Button icon="pi pi-search"
            className={estilizarBotãoTabela(usuárioLogado.cor_tema,
                obraArteConsultada?.id === obra_arte.id)}
            tooltip="Consultar Obra de Arte" tooltipOptions={{ position: 'top' }} onClick={consultar}/>
        );
    };
  
    function DropdownÁreaTemplate(opções) {
        function alterarFiltroDropdown(event)
            { return opções.filterCallback(event.value, opções.index); };
        return <Dropdown value={opções.value} options={opçõesTipo} placeholder="Selecione"
            onChange={alterarFiltroDropdown} showClear />;
    };
  
    function BooleanBodyTemplate(obra_arte) {
        if (obra_arte.disponível_venda) return "Sim";
        else return "Não";
    };
  
    function BooleanFilterTemplate(opções) {
        function alterarFiltroTriState(event) { return opções.filterCallback(event.value); };
        return (
            <div>
                <label>Disponível para Venda:</label>
                <TriStateCheckbox
                    className={estilizarTriStateCheckbox(usuárioLogado?.cor_tema)} value={opções.value}
                    onChange={alterarFiltroTriState}/>
            </div>
        );
    };
  
    useEffect(() => {
        let desmontado = false;
        async function buscarObrasArteArtista() {
            try {
                const response = await serviçoBuscarObrasArteArtista(usuárioLogado.cpf);
                if (!desmontado && response.data) { setListaObrasArte(response.data); }
            } catch (error) {
                const erro = error.response.data.erro;
                if (erro) mostrarToast(referênciaToast, erro, "error");
            }
        };
        buscarObrasArteArtista();
        return () => desmontado = true;
    }, [usuárioLogado.cpf]);
    
    return ( 
        <div className={estilizarFlex()}>
            <Card title="Administrar Obras de Arte" className={estilizarCard(usuárioLogado.cor_tema)}>
                <DataTable dataKey="id" size="small" paginator rows={TAMANHOS.MAX_LINHAS_TABELA}
                    emptyMessage="Nenhuma obra de arte encontrada." value={listaObrasArte} 
                    responsiveLayout="scroll" breakpoint="490px" removableSort 
                    className={estilizarDataTable()}
                    paginatorClassName={estilizarDataTablePaginator(usuárioLogado.cor_tema)}>
                    <Column bodyClassName={estilizarColunaConsultar()} body={ConsultarTemplate}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)}/>
                    <Column field="título" header="Título" filter showFilterOperator={false}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>
                    <Column headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)}
                        field="tipo" header="Tipo" filter filterMatchMode="equals"
                        filterElement={DropdownÁreaTemplate} showClearButton={false}
                        showFilterOperator={false} showFilterMatchModes={false}
                        filterMenuClassName={estilizarFilterMenu()} showFilterMenuOptions={false} sortable />
                    <Column field="técnica" header="Técnica" filter showFilterOperator={false}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>
                    <Column field="disponível_venda" header="Disponível para Venda" filter 
                        showFilterOperator={false}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable
                        filterMatchMode="equals" filterElement={BooleanFilterTemplate}
                        body={BooleanBodyTemplate} showClearButton={false} showAddButton={false}
                        filterMenuClassName={estilizarFilterMenu()} dataType="boolean"/>
                </DataTable>
                <Divider className={estilizarDivider()}/>
                <Button className={estilizarBotãoRetornar()} label="Retornar"    
                    onClick={retornarPáginaInicial}/>
                <Button className={estilizarBotão()} label="Adicionar" onClick={adicionarObraArte}/>
            </Card>
        </div>
    );
}