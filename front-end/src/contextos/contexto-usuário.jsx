import { createContext, useState } from "react";

const ContextoUsuário = createContext();

export default ContextoUsuário;

export function ProvedorUsuário({ children }) {
    const [cpfVerificado, setCpfVerificado] = useState(null);
    const [novaSenha, setNovaSenha] = useState({});
    const [tokenRecuperação, setTokenRecuperação] = useState(null);
    const [usuárioLogado, setUsuárioLogado] = useState(null);
    const [confirmaçãoUsuário, setConfirmaçãoUsuário] = useState(null);
    const [mostrarModalConfirmação, setMostrarModalConfirmação] = useState(false);

    return (
        <ContextoUsuário.Provider value={{  cpfVerificado, setCpfVerificado, novaSenha, setNovaSenha, 
            tokenRecuperação, setTokenRecuperação, usuárioLogado, setUsuárioLogado, confirmaçãoUsuário, 
            setConfirmaçãoUsuário, mostrarModalConfirmação, setMostrarModalConfirmação
        }}>{children}</ContextoUsuário.Provider>
    );
}