import { logarUsuario } from "@/firebase/autenticacao";
import FormularioBasico from "../template/FormularioBasico";
import { useState } from "react";

interface LoginProps {
    setUsuarioLogado: (p: any) => void;
}

export default function (props: LoginProps) {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("123456789");

    const inputs = [
        {
            tipo: "email",
            valor: email,
            setValor: setEmail,
            label: "Email",
        },
        {
            tipo: "text",
            valor: senha,
            setValor: setSenha,
            label: "Senha",
        },
    ];

    return (
        <FormularioBasico
            inputs={inputs}
            titulo="Login"
            textoBotao="Logar"
            textoSucesso="Usuário logado"
            onClick={async () => {
                const usuario = await logarUsuario(email, senha)
                props.setUsuarioLogado(usuario)
                setEmail("");
            }}
        ></FormularioBasico>
    );
}
