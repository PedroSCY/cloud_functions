import { useState } from "react";
import FormularioComResposta from "../template/FormularioComResposta";
import { publicarNotificacao } from "@/firebase/pubsub";

export default function () {
    const [id, setId] = useState("");

    const inputs = [
        {
            tipo: "text",
            valor: id,
            setValor: setId,
            label: "Id do usuário",
        },
    ];

    return (
        <FormularioComResposta
            inputs={inputs}
            textoBotao="Publicar"
            titulo="Publicar Notificacao"
            onClick={async () => {
                const resposta = await publicarNotificacao(id)
                setId("");
                return resposta
            }}
        />
    );
}
