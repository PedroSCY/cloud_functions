import { useState } from "react";
import FormularioComResposta from "../template/FormularioComResposta";
import { pegarEvento } from "@/firebase/api";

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
        <FormularioComResposta
            inputs={inputs}
            textoBotao="Pegar"
            titulo="Pegar Evento"
            onClick={async () => {
                const r = await pegarEvento(id)
                setId("");
                return r
            }}
        />
    );
}
