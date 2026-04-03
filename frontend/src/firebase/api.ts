import { Evento } from "@/types";
import { auth } from "./config";

function rota(texto: string, id?: string) {
    // return `http://127.0.0.1:5001/scy-cloudfn/us-central1/api-${texto}`;
    // return `https://us-central1-scy-cloudfn.cloudfunctions.net/api-${texto}${id? `/${id}` : ""}`;
    // return `http://127.0.0.1:5001/scy-cloudfn/us-central1/apiExpress/${texto}${id ? `/${id}` : ""}`;
    return `https://us-central1-scy-cloudfn.cloudfunctions.net/apiExpress/${texto}${id? `/${id}` : ""}`;
}

function validarResposta(resposta: Response) {
    if (resposta.status == 403) {
        throw new Error("Acesso Negado");
    }
}

async function gereHeaderAuth() {
    const token = await auth.currentUser?.getIdToken();
    return { authorization: `Bearer ${token}` };
}

export async function criarEvento({ nome, local, data }: Evento) {
    const opcoes = {
        method: "POST",
        body: JSON.stringify({
            nome,
            local,
            data: new Date(data).getTime() + 3 * 3600000,
        }),
        headers: await gereHeaderAuth(),
    };
    console.log(data);
    const resposta = await fetch(rota("criar"), opcoes);
    validarResposta(resposta);
}

export async function pegarEventos() {
    const opcoes = {
        headers: await gereHeaderAuth(),
    };
    const resposta = await fetch(rota("pegar"), opcoes);
    validarResposta(resposta);
    return resposta.json();
}

export async function pegarEvento(id: string) {
    const opcoes = {
        headers: await gereHeaderAuth(),
    };
    const resposta = await fetch(rota("pegarPorId", id), opcoes);
    validarResposta(resposta);
    return resposta.json();
}

export async function excluirEvento(id: string) {
    const opcoes = {
        method: "DELETE",
        headers: await gereHeaderAuth(),
    };
    const resposta = await fetch(rota("excluir", id), opcoes);
    validarResposta(resposta);
}

export async function atualizarEvento({ id, nome, local, data }: Evento) {
    const opcoes = {
        method: "PUT",
        body: JSON.stringify({
            nome,
            local,
            data: new Date(data).getTime() + 3 * 3600000,
        }),
        headers: await gereHeaderAuth(),
    };
    console.log(data);
    const resposta = await fetch(rota("atualizar", id), opcoes);
    validarResposta(resposta);
}
