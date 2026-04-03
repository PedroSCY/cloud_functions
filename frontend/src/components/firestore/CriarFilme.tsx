import { useState } from "react";
import FormularioBasico from "../template/FormularioBasico";
import { criarFilme } from "@/firebase/firestore";

export default function () {
    const [nome, setNome] = useState("");

    const inputs = [
        {
            tipo: "text",
            valor: nome,
            setValor: setNome,
            label: "Nome do filme:",
        },
    ];

    return (
        <FormularioBasico
            inputs={inputs}
            titulo="Criar Filme"
            textoBotao="Criar"
            textoSucesso="Filme Criado"
            onClick={async () => {
                await criarFilme(nome)
                setNome("");
            }}
        ></FormularioBasico>
    );
}
