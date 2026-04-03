import { addDoc, collection } from "firebase/firestore";
import { banco, pegarFuncao } from "./config";

const publicarMensagem = pegarFuncao("pubsub-publicarMensagem");

function aleatorioEntre(min: number, max: number) {
    const numero = Math.floor(Math.random() * (max - min + 1));
    return `${numero}`
}

export async function publicarNotificacao(idGenerico: string) {
    const resposta = await publicarMensagem({
        topico: "notificacao",
        mensagem: {
            numeroSorte: aleatorioEntre(100,300),
            idUsuario: idGenerico,
        },
    });
    return resposta.data;
}

export async function criarEstoque() {
    await addDoc(collection(banco,"estoque"),{
        nome: "caneta",
        disponivel: 8000
    })
}

export async function publicarPedido(qtde:string) {
    const resposta = await publicarMensagem({
        topico: "pedido",
        mensagem: {
            idPedido: aleatorioEntre(10000, 99999),
            qtde
        }
    })
    return resposta.data
}
