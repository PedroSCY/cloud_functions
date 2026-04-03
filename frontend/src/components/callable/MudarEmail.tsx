import { useEffect, useState } from "react";
import FormularioBasico from "../template/FormularioBasico";
import Login from "../autenticacao/Login";
import UsuarioLogado from "../autenticacao/UsuarioLogado";
import Logout from "../autenticacao/Logout";
import { mudaEmail } from "@/firebase/callable";
import { auth } from "@/firebase/config";
import { logoutUsuario } from "@/firebase/autenticacao";

export default function () {
    const [novoEmail, setNovoEmail] = useState("");
    const [senha, setSenha] = useState("123456789");
    const [usuario, setUsuario] = useState<any>();

    auth.onAuthStateChanged(()=>{
        setUsuario(auth.currentUser)
    })

    useEffect(()=>{
        (async () =>{
            await logoutUsuario()
        })()
    },[])

    const inputs = [
        {
            tipo: "email",
            valor: novoEmail,
            setValor: setNovoEmail,
            label: "Novo email",
        },
        {
            tipo: "text",
            valor: senha,
            setValor: setSenha,
            label: "Senha",
        },
    ];

    return (
        <div className="flex gap-4 flex-col">
            {usuario && <UsuarioLogado usuario={usuario} />}
            <div className="flex gap-4">
                <Login setUsuarioLogado={setUsuario} />

                <FormularioBasico
                    inputs={inputs}
                    titulo="Alterar Email"
                    textoBotao="Alterar"
                    textoSucesso="Email alterado"
                    onClick={async () => {
                        await mudaEmail({uid: usuario?.uid, novoEmail, senha})
                        setNovoEmail("");
                    }}
                ></FormularioBasico>
            </div>
            <Logout setUsuarioLogado={setUsuario}/>
        </div>
    );
}
