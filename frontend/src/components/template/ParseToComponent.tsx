import { Evento, Filme, TipoComponente } from "@/types";
import React from "react";
import CardEvento from "./CardEvento";
import CardFilme from "./CardFilme";

interface parseProps {
    mensagem: string | any[];
    TipoComponente?: TipoComponente;
}

function ParseToComponent({ mensagem, TipoComponente }: parseProps) {
    try {
        if (typeof mensagem === "string" || !TipoComponente) {
            return <span>{JSON.stringify(mensagem)}</span>;
        } else if (Array.isArray(mensagem) && mensagem.length === 0) {
            return (
                <div className="p-2 flex flex-1 border rounded-lg text-xs justify-center">
                    Vazio.
                </div>
            );
        } else {
            return mensagem.map((e) => {
                if (TipoComponente === "Evento") {
                    return <CardEvento evento={e as Evento} />;
                } else if (TipoComponente === "Filme"){
                    return <CardFilme filme={e as Filme}/>
                } else {
                    return (
                        <div className="p-2 flex flex-1 border rounded-lg text-xs justify-center">
                            Não adicionei um componente ainda
                        </div>
                    );
                }
            });
        }
    } catch (error) {
        console.log(error);
    }
}

export default ParseToComponent;
