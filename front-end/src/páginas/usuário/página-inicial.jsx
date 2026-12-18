import { useContext } from "react";
import { Card } from "primereact/card";
import { Image } from "primereact/image";
import ContextoUsuário from "../../contextos/contexto-usuário";
import galeria from "../../imagens/galeria.jpg";
import { estilizarCard, estilizarCardHeaderCentralizado, estilizarPáginaÚnica }
 from "../../utilitários/estilos";
export default function PáginaInicial() {
 const { usuárioLogado } = useContext(ContextoUsuário);
 function HeaderCentralizado() {
   return (<div className={estilizarCardHeaderCentralizado()}>
     Galeria Virtual de Obras Cadastradas</div>)
 };
 return (
   <div className={estilizarPáginaÚnica()}>
     <Card header={HeaderCentralizado} className={estilizarCard(usuárioLogado.cor_tema)}>
       <Image src={galeria} alt="Venha contemplar as obras!" width={1100} />
     </Card>
   </div>
 );
};