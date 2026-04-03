import { useState } from "react";
import FormularioBasico from "../template/FormularioBasico";
import { atualizarEvento, pegarEvento } from "@/firebase/api";
import { formatarDataInput } from "@/utils/formatarData";

export default function () {
    const [nome, setNome] = useState("");
    const [id, setId] = useState("");
    const [local, setLocal] = useState("");
    const [data, setData] = useState("");

    const buscarEvento = async () => {
        if (!id || id === "") {
            setNome("");
            setLocal("");
            setData("");
        }
        try {
            const evento = await pegarEvento(id);

            if (evento) {
                setNome(evento.nome || "");
                setLocal(evento.local || "");
                setData(formatarDataInput(evento.data) || "");
            }
        } catch (error) {
            console.error("Erro ao buscar evento:", error);
        }
    };

    const inputs = [
        {
            tipo: "text",
            valor: id,
            setValor: setId,
            label: "Id do evento",
            onBlur: buscarEvento,
        },
        {
            tipo: "text",
            valor: nome,
            setValor: setNome,
            label: "Novo nome",
        },
        {
            tipo: "text",
            valor: local,
            setValor: setLocal,
            label: "Novo Local",
        },
        {
            tipo: "date",
            valor: data,
            setValor: setData,
            label: "Nova Data",
        },
    ];

    function validarCampos() {
        if(!(id && nome && local && data)){
            throw new Error("Preencha todos os campos")
        }
        return
    }

    return (
        <FormularioBasico
            inputs={inputs}
            textoBotao="Editar"
            titulo="Editar Evento"
            textoSucesso="Evento editado"
            onClick={async () => {
                validarCampos()
                await atualizarEvento({ id, nome, local, data });
                setId("");
                setNome("");
                setLocal("");
                setData("");
            }}
        />
    );
}
