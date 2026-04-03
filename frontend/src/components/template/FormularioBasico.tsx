import Input from "./Input";
import InputModel from "@/data/models/InputModel";
import Botao from "./Botao";
import { useState } from "react";

interface FormularioProps {
    inputs: InputModel[];
    titulo: string;
    textoBotao: string;
    textoSucesso: string;
    onClick?: () => Promise<void>;
    InputExtra?: any;
}

export default function (props: FormularioProps) {
    const [mostrarMensagem, setMostrarMensagem] = useState(false);
    const [mensagem, setMensagem] = useState("");

    const inputs = props.inputs.map((input) => {
        return (
            <Input
                key={input.label}
                tipo={input.tipo}
                valor={input.valor}
                setValor={input.setValor}
                label={input.label}
                onBlur={input.onBlur}
            ></Input>
        );
    });

    function mostraMensagemPorSegundos(segundos: number) {
        const millis = segundos * 1000;
        setMostrarMensagem(true);
        setTimeout(() => {
            setMostrarMensagem(false);
            setMensagem("");
        }, millis);
    }

    return (
        <div className="flex flex-col w-full bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-3 rounded-md items-center justify-center h-fit max-w-full">
            <h2 className="text-3xl font-bold mb-3 text-center text-gray-600">{props.titulo}</h2>
            {inputs}
            {props.InputExtra && <props.InputExtra />}
            <Botao
                onClick={async () => {
                    try {
                        await props.onClick?.();
                        setMensagem(props.textoSucesso);
                        mostraMensagemPorSegundos(30);
                    } catch (e: any) {
                        setMensagem(e.message);
                        mostraMensagemPorSegundos(5);
                    }
                }}
                texto={props.textoBotao}
            />
            {mostrarMensagem && <span>{mensagem}</span>}
        </div>
    );
}
