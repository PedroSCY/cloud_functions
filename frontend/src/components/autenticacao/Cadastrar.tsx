import { useState } from "react";
import FormularioBasico from "../../../src/components/template/FormularioBasico";
import { cadastrarUsuario } from "@/firebase/autenticacao";

export default function () {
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
            titulo="Cadastro"
            textoBotao="Cadastrar"
            textoSucesso="Usuário cadastrado"
            onClick={async () => {
                await cadastrarUsuario(email,senha)
                setEmail("");
            }}
        ></FormularioBasico>
    );
}
