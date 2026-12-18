import { createContext, useState } from "react";

const ContextoArtista = createContext();
export default ContextoArtista;

export function ProvedorArtista({ children }) {
    const [obraArteConsultada, setObraArteConsultada] = useState({});
    const [preferênciaConsultada, setPreferênciaConsultada] = useState(null);
    const [patrocinadorPreferenciado, setPatrocinadorPreferenciado] = useState(null);
    return (
        <ContextoArtista.Provider value={{ obraArteConsultada, setObraArteConsultada,  
            preferênciaConsultada, setPreferênciaConsultada, patrocinadorPreferenciado, 
            setPatrocinadorPreferenciado
        }}>{children}</ContextoArtista.Provider>
    );  
}