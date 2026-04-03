"use client";
import Cadastrar from "@/components/autenticacao/Cadastrar";
import Login from "@/components/autenticacao/Login";
import Logout from "@/components/autenticacao/Logout";
import UsuarioLogado from "@/components/autenticacao/UsuarioLogado";
import { useEffect, useState } from "react";

export default function () {
    const [usuarioLogado, setUsuarioLogado] = useState<any>();
    return (
        <div className="flex flex-col gap-4">
            {usuarioLogado && <UsuarioLogado usuario={usuarioLogado} />}
            <div className="flex gap-4">
                <Cadastrar />
                <Login setUsuarioLogado={setUsuarioLogado} />
                <Logout setUsuarioLogado={setUsuarioLogado} />
            </div>
        </div>
    );
}
