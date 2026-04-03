import Input from "./Input";
import InputModel from "@/data/models/InputModel";
import Botao from "./Botao";
import { useState } from "react";
import Evento from "@/types";
import CardEvento from "./CardEvento";

interface FormularioProps {
    inputs: InputModel[];
    titulo: string;
    textoBotao: string;
    onClick: () => Promise<any>;
}

export default function (props: FormularioProps) {
    const [mostrarMensagem, setMostrarMensagem] = useState(false);
    const [mensagem, setMensagem] = useState<string | Evento>("");

    function mostraMensagemPorSegundos(segundos: number) {
        const millis = segundos * 1000;
        setMostrarMensagem(true);
        setTimeout(() => {
            setMostrarMensagem(false);
            setMensagem("");
        }, millis);
    }

    const inputs = props.inputs.map((input) => {
        return (
            <Input
                key={input.label}
                tipo={input.tipo}
                valor={input.valor}
                setValor={input.setValor}
                label={input.label}
            ></Input>
        );
    });

    function parseToComponent() {
        try {
            if (typeof mensagem === "string") {
                return <span>{JSON.stringify(mensagem)}</span>;
            } else if (Array.isArray(mensagem) && mensagem.length === 0) {
                return (
                    <div className="p-2 flex flex-1 border rounded-lg text-xs justify-center">
                        Nenhum evento encontrado.
                    </div>
                );
            } else {
                return <CardEvento evento={mensagem as Evento} />;
            }
        } catch (error) {
            console.log("deu ruim");
            console.log(error);
        }
    }

    return (
        <div className="flex flex-col w-full bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-3 rounded-md items-center justify-center h-fit max-w-full">
            <h2 className="text-3xl font-bold mb-3 text-center text-gray-600">
                {props.titulo}
            </h2>
            {inputs}
            <Botao
                onClick={async () => {
                    try {
                        const r = await props.onClick();
                        setMensagem(r);
                        mostraMensagemPorSegundos(30);
                    } catch (e: any) {
                        setMensagem(e.message);
                        mostraMensagemPorSegundos(5);
                    }
                }}
                texto={props.textoBotao}
            />
            {mostrarMensagem && (
                <div className="flex w-full py-2 flex-col gap-2">
                    {parseToComponent()}
                </div>
            )}
        </div>
    );
}
