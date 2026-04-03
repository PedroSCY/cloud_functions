import { useState } from "react";
import FormularioComResposta from "../template/FormularioComResposta";
import BotaoComResposta from "../template/BotaoComResposta";
import { criarEstoque, publicarNotificacao, publicarPedido } from "@/firebase/pubsub";

export default function () {
    const [quantidade, setQuantidade] = useState("");

    const inputs = [
        {
            tipo: "text",
            valor: quantidade,
            setValor: setQuantidade,
            label: "Quantidade",
        },
    ];

    return (
        <div className=" flex flex-col gap-2 w-full">
            <BotaoComResposta
                texto="Criar"
                titulo="Estoque"
                onClick={async () => {
                    await criarEstoque()
                    return "Estoque Criado";
                }}
            />

            <FormularioComResposta
                inputs={inputs}
                textoBotao="Pedir"
                titulo="Quantidade de itens"
                onClick={async () => {
                    const r = await publicarPedido(quantidade)
                    setQuantidade("");
                    return r
                }}
            />
        </div>
    );
}
