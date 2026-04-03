"use client";
import CriarEvento from "@/components/api/CriarEvento";
import EditarEvento from "@/components/api/EditarEvento";
import ExcluirEvento from "@/components/api/ExcluirEvento";
import PegarEvento from "@/components/api/PegarEvento";
import PegarEventos from "@/components/api/PegarEventos";
import Login from "@/components/autenticacao/Login";
import Logout from "@/components/autenticacao/Logout";
import UsuarioLogado from "@/components/autenticacao/UsuarioLogado";
import { logoutUsuario } from "@/firebase/autenticacao";
import { useEffect, useState } from "react";

export default function () {
    const [usuarioLogado, setUsuarioLogado] = useState<any>();

    useEffect(()=>{
        (async function(){
            await logoutUsuario()
        })()
    },[])

    return (
        <div className="flex flex-col gap-4">
            {usuarioLogado && <UsuarioLogado usuario={usuarioLogado} />}
            <div className="flex gap-4">
                <CriarEvento /> <PegarEventos /> <PegarEvento /> <ExcluirEvento /> <EditarEvento />
            </div>
            <div className="flex gap-4">
                <Login setUsuarioLogado={setUsuarioLogado} /> <Logout setUsuarioLogado={setUsuarioLogado}/>
            </div>
        </div>
    );
}
