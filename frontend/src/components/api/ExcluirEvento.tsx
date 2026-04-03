import { useState } from "react";
import FormularioBasico from "../template/FormularioBasico";
import { excluirEvento } from "@/firebase/api";

export default function () {
    const [id, setId] = useState("");

    const inputs = [
        {
            tipo: "text",
            valor: id,
            setValor: setId,
            label: "Id do evento",
        },
    ];

    return (
        <FormularioBasico
            inputs={inputs}
            textoBotao="Excluir"
            titulo="Excluir Evento"
            textoSucesso="Evento Excluido"
            onClick={async () => {
                await excluirEvento(id)
                setId("");
            }}
        />
    );
}
