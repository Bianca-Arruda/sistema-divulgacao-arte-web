import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Divider } from "primereact/divider";
import { Dropdown } from "primereact/dropdown";
import { Toast } from "primereact/toast";
import { TriStateCheckbox } from "primereact/tristatecheckbox";

import ContextoUsuário from "../../contextos/contexto-usuário";
import ContextoPatrocinador from "../../contextos/contexto-patrocinador";
import { serviçoBuscarObrasArte } from "../../serviços/serviços-patrocinador";
import mostrarToast from "../../utilitários/mostrar-toast";
import { TAMANHOS, estilizarBotãoRetornar, estilizarBotãoTabela, estilizarCard, 
    estilizarColumnHeader, estilizarColunaConsultar, estilizarDataTable, estilizarDataTablePaginator, 
    estilizarDivider, estilizarFilterMenu, estilizarFlex, estilizarTriStateCheckbox }
    from "../../utilitários/estilos";
   
export default function PesquisarObrasArte() {
    const referênciaToast = useRef(null);
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { obraArteConsultada, setObraArteConsultada, setObraArteSelecionada }
       = useContext(ContextoPatrocinador);
    const [listaObrasArte, setListaObrasArte] = useState([]);
    const navegar = useNavigate();
    const opçõesTipo = [{ label: "Pintura", value: "pintura" },
        { label: "Escultura", value: "escultura" }];
    
    function retornarCadastrarPreferência() {
        setObraArteSelecionada(obraArteConsultada);
        setObraArteConsultada(null);
        navegar("../cadastrar-preferencia");
    };

    function ConsultarTemplate(obra_arte) {
        return (
            <Button icon="pi pi-search"
                className={estilizarBotãoTabela(usuárioLogado.cor_tema,
                    obraArteConsultada?.id === obra_arte.id)}
                tooltip="Consultar Obra de Arte" tooltipOptions={{ position: 'top' }}
                onClick={() => {
                    setObraArteConsultada(obra_arte);
                    navegar("../consultar-obra-arte");
                }}/>
        );
    };

    function DropdownÁreaTemplate(opções) {
        function alterarFiltroDropdown(event) {
            return opções.filterCallback(event.value, opções.index);
        };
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
                <label>Dispobível para Venda:</label>
                <TriStateCheckbox
                    className={estilizarTriStateCheckbox(usuárioLogado?.cor_tema)} value={opções.value}
                    onChange={alterarFiltroTriState}/>
            </div>
        );
    };

    useEffect(() => {
        let desmontado = false;
        async function buscarObrasArte() {
            try {
                const response = await serviçoBuscarObrasArte();
                if (!desmontado && response.data) setListaObrasArte(response.data);
            } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "error"); }
        };
        buscarObrasArte();
        return () => desmontado = true;
    }, [usuárioLogado.cpf]);
    
    return ( 
        <div className={estilizarFlex()}>
            <Toast ref={referênciaToast} position="bottom-center"/>
            <Card title="Pesquisar Obras de Arte" className={estilizarCard(usuárioLogado.cor_tema)}>
                <DataTable dataKey="id" size="small" paginator rows={TAMANHOS.MAX_LINHAS_TABELA}
                    emptyMessage="Nenhuma obra de arte encontrada." value={listaObrasArte} 
                    responsiveLayout="scroll" breakpoint="490px" removableSort 
                    className={estilizarDataTable()}
                    paginatorClassName={estilizarDataTablePaginator(usuárioLogado.cor_tema)}>
                    <Column bodyClassName={estilizarColunaConsultar()} body={ConsultarTemplate}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)}/>
                    <Column field="artista.usuário.nome" header="Nome do Artista" filter 
                        showFilterOperator={false}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>
                    <Column field="título" header="Título" filter showFilterOperator={false}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>
                    <Column headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)}
                        field="tipo" header="Tipo" filter filterMatchMode="equals"
                        filterElement={DropdownÁreaTemplate} showClearButton={false}
                        showFilterOperator={false} showFilterMatchModes={false}
                        filterMenuClassName={estilizarFilterMenu()} showFilterMenuOptions={false} sortable />
                    <Column field="técnica" header="Técnica" filter showFilterOperator={false}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>
                    <Column field="disponível_venda" header="Disponível para Venda" dataType="boolean" filter 
                        showFilterOperator={false}
                        body={BooleanBodyTemplate} filterElement={BooleanFilterTemplate} 
                        filterMatchMode="equals" showClearButton={false} showAddButton={false} 
                        filterMenuClassName={estilizarFilterMenu()}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>
                </DataTable>
                <Divider className={estilizarDivider()}/>
                <Button className={estilizarBotãoRetornar()} label="Retornar" 
                    onClick={retornarCadastrarPreferência}/>
            </Card>
        </div>
    );
}