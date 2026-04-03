import { useState } from "react";
import Formulario from "../template/FormularioBasico";
import { criarPost, limpaTexto } from "@/firebase/callable";

export default function () {
    const [texto, setTexto] = useState("");

    const inputs = [
        {
            tipo: "textarea",
            valor: texto,
            setValor: setTexto,
            label: "Conteúdo:",
        },
    ];

    return (
        <Formulario
            inputs={inputs}
            titulo="Criar Post"
            textoBotao="Salvar"
            textoSucesso="Post Criado"
            onClick={async () => {
                const resultado = await limpaTexto(texto)
                const textoLimpo = resultado.data as string
                await criarPost(textoLimpo)
                setTexto("");
            }}
        ></Formulario>
    );
}
