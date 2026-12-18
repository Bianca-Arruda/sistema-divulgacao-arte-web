import { createContext, useState } from "react";

const ContextoPatrocinador = createContext();
export default ContextoPatrocinador;

export function ProvedorPatrocinador({ children }) {
    const [preferênciaConsultada, setPreferênciaConsultada] = useState({});
    const [obraArteConsultada, setObraArteConsultada] = useState({});
    const [obraArteSelecionada, setObraArteSelecionada] = useState({});
    const [obraArtePreferência, setObraArtePreferência] = useState({});
    const [artistaProponente, setArtistaProponente] = useState({});
    
    return (
        <ContextoPatrocinador.Provider value={{
            preferênciaConsultada, setPreferênciaConsultada, obraArteConsultada, setObraArteConsultada, 
            obraArteSelecionada, setObraArteSelecionada, obraArtePreferência, setObraArtePreferência,
            artistaProponente, setArtistaProponente
        }}>{children}</ContextoPatrocinador.Provider>
    );  
}