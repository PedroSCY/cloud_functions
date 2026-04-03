import { useState } from "react";
import FormularioBasico from "../template/FormularioBasico";
import { criarEvento } from "@/firebase/api";

export default function () {
    const [nome, setNome] = useState("");
    const [local, setLocal] = useState("");
    const [data, setData] = useState("");

    const inputs = [
        {
            tipo: "text",
            valor: nome,
            setValor: setNome,
            label: "Nome do evento",
        },
        {
            tipo: "text",
            valor: local,
            setValor: setLocal,
            label: "Local do evento",
        },
        {
            tipo: "date",
            valor: data,
            setValor: setData,
            label: "Data do evento",
        },
    ];

    return (
        <FormularioBasico
            inputs={inputs}
            textoBotao="Criar"
            titulo="Criar Evento"
            textoSucesso="Evento criado"
            onClick={async () => {
                await criarEvento({nome, local, data});
                setNome("");
                setLocal("");
                setData("");
            }}
        />
    );
}
