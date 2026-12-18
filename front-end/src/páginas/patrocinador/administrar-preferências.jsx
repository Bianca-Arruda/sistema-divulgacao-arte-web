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
import mostrarToast from "../../utilitários/mostrar-toast";
import { serviçoBuscarPreferênciasPatrocinador } from "../../serviços/serviços-patrocinador";
import { TAMANHOS, estilizarBotão, estilizarBotãoRetornar, estilizarBotãoTabela, estilizarCard,   
 estilizarColumnHeader, estilizarColunaConsultar, estilizarDataTable, estilizarDataTablePaginator, 
 estilizarDivider, estilizarFilterMenu, estilizarFlex, estilizarTriStateCheckbox }
 from "../../utilitários/estilos";

 export default function AdministrarPreferências() {
    const referênciaToast = useRef(null);
    const { usuárioLogado } = useContext(ContextoUsuário);
    const { preferênciaConsultada, setPreferênciaConsultada, setObraArteSelecionada }
    = useContext(ContextoPatrocinador);
    const [listaPreferências, setListaPreferências] = useState([]);
    const navegar = useNavigate();
    const opçõesTipo = [{ label: "Pintura", value: "pintura" },
        { label: "Escultura", value: "escultura" }];
    
    function retornarPáginaInicial() { navegar("/pagina-inicial"); };
      
    function adicionarPreferência() {
        setPreferênciaConsultada(null);
        setObraArteSelecionada(null);
        navegar("../cadastrar-preferencia");
    };
      
    function ConsultarTemplate(preferência) {
        function consultar() {
            setPreferênciaConsultada(preferência);
            setObraArteSelecionada(null);
            navegar("../cadastrar-preferencia");
        };
        return (
          <Button icon="pi pi-search"
            className={estilizarBotãoTabela(usuárioLogado.cor_tema,
               preferênciaConsultada?.id === preferência.id)}
            tooltip="Consultar preferência" tooltipOptions={{ position: 'top' }} onClick={consultar}/>
        );
    };

    function DropdownÁreaTemplate(opções) {
        function alterarFiltroDropdown(event) { 
          return opções.filterCallback(event.value, opções.index);
        };
        return <Dropdown value={opções.value} options={opçõesTipo} placeholder="Selecione"
          onChange={alterarFiltroDropdown} showClear />;
    };

    function BooleanBodyTemplate(preferência) {
        if (preferência.interesse_compra) return "Sim";
        else return "Não";
    };
      
    function BooleanFilterTemplate(opções) {
        function alterarFiltroTriState(event) { return opções.filterCallback(event.value); };
        return (
            <div>
                <label>Interesse em Comprar:</label>
                <TriStateCheckbox
                    className={estilizarTriStateCheckbox(usuárioLogado?.cor_tema)} value={opções.value}
                    onChange={alterarFiltroTriState}/>
            </div>
        );
      };
      
    useEffect(() => {
        let desmontado = false;
        async function buscarPreferênciasPatrocinador() {
            try {
                const response = await serviçoBuscarPreferênciasPatrocinador(usuárioLogado.cpf);
                if (!desmontado && response.data) setListaPreferências(response.data);
            } catch (error) { mostrarToast(referênciaToast, error.response.data.erro, "error"); }
        };
        buscarPreferênciasPatrocinador();
        return () => desmontado = true;
    }, [usuárioLogado.cpf]);

    return ( 
        <div className={estilizarFlex()}>
            <Toast ref={referênciaToast} position="bottom-center"/>
            <Card title="Administrar Preferências" className={estilizarCard(usuárioLogado.cor_tema)}>
                <DataTable dataKey="id" size="small" paginator rows={TAMANHOS.MAX_LINHAS_TABELA}
                    emptyMessage="Nenhuma preferência encontrada." value={listaPreferências} 
                    responsiveLayout="scroll" breakpoint="490px" removableSort 
                    className={estilizarDataTable()}
                    paginatorClassName={estilizarDataTablePaginator(usuárioLogado.cor_tema)}>
                    <Column bodyClassName={estilizarColunaConsultar()} body={ConsultarTemplate}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)}/>
                    <Column field="obra_arte.artista.usuário.nome" header="Artista" filter 
                        showFilterOperator={false}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>
                    <Column headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)}
                        field="obra_arte.tipo" header="Tipo" filter filterMatchMode="equals"
                        filterElement={DropdownÁreaTemplate} showClearButton={false}
                        showFilterOperator={false} showFilterMatchModes={false}
                        filterMenuClassName={estilizarFilterMenu()} showFilterMenuOptions={false} sortable/>
                    <Column field="obra_arte.título" header="Obra de Arte" filter showFilterOperator={false}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>
                    <Column field="interesse_compra" header="Interesse em Comprar" dataType="boolean" filter 
                        showFilterOperator={false} body={BooleanBodyTemplate} 
                        filterElement={BooleanFilterTemplate} filterMatchMode="equals" showClearButton={false}
                        showAddButton={false} filterMenuClassName={estilizarFilterMenu()}
                        headerClassName={estilizarColumnHeader(usuárioLogado.cor_tema)} sortable/>          
                </DataTable>
                <Divider className={estilizarDivider()}/>
                <Button className={estilizarBotãoRetornar()} label="Retornar" 
                    onClick={retornarPáginaInicial}/>
                <Button className={estilizarBotão()} label="Adicionar" onClick={adicionarPreferência}/>
            </Card>
        </div>
    );
}