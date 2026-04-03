import Botao from "./Botao";
import { useState } from "react";
import { Evento, TipoComponente } from "@/types";
import ParseToComponent from "./ParseToComponent";

interface BotaoComRespostaProps {
    titulo: string;
    texto: string;
    onClick?: () => Promise<any>;
    tipoComponente?: TipoComponente;
}

export default function (props: BotaoComRespostaProps) {
    const [mostrarMensagem, setMostrarMensagem] = useState(false);
    const [mensagem, setMensagem] = useState<string | Evento[]>("");

    function mostraMensagemPorSegundos(segundos: number) {
        const millis = segundos * 1000;
        setMostrarMensagem(true);
        setTimeout(() => {
            setMostrarMensagem(false);
            setMensagem("");
        }, millis);
    }

    return (
        <div className="flex flex-col w-full bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-3 rounded-md items-center justify-center h-fit">
            <h2 className="text-3xl font-bold mb-3 text-center text-gray-600">
                {props.titulo}
            </h2>
            <Botao
                onClick={async () => {
                    try {
                        const r = await props.onClick?.();
                        setMensagem(r);
                        mostraMensagemPorSegundos(30);
                    } catch (e: any) {
                        setMensagem(e.message);
                        mostraMensagemPorSegundos(5);
                    }
                }}
                texto={props.texto}
            />
            {mostrarMensagem && (
                <div className="flex w-full py-2 flex-col gap-2">
                    <ParseToComponent mensagem={mensagem} TipoComponente={props.tipoComponente}/>
                </div>
            )}
        </div>
    );
}
