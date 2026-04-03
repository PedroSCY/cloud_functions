import { logoutUsuario } from "@/firebase/autenticacao";
import BotaoComResposta from "../template/BotaoComResposta";

interface LogoutProps {
    setUsuarioLogado: (p: any) => void;
}

export default function (props: LogoutProps) {
    const mensagem = "Usuário deslogado";
    return (
        <BotaoComResposta
            titulo="Logout"
            texto="Sair"
            onClick={async () => {
                await logoutUsuario()
                props.setUsuarioLogado(null)
                return mensagem;
            }}
        />
    );
}
