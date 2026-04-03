
import { Evento } from "@/types";
import { formatarData } from "@/utils/formatarData";

import React from "react";

export default function CardEvento(props: { evento: Evento }) {
    const evento = props.evento;
    return (
        <div className="p-2 flex flex-1 flex-col border rounded-lg ">
            <p className="flex flex-1 text-[0.5rem] justify-end">
                {formatarData(evento.data)}
            </p>
            <p className="flex flex-1 text-md font-black justify-center">
                {evento.nome}
            </p>
            <p className="flex flex-1 justify-center text-xs">
                Local: {evento.local}
            </p>
        </div>
    );
}
