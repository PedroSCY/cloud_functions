import { addDoc, collection, getDocs } from "firebase/firestore";
import { banco } from "./config";

export async function criarFilme(titulo: string) {
    await addDoc(collection(banco, "filmes"), { titulo });
}

export async function criarAvaliacao(
    idFilme: string,
    titulo: string,
    comentario: string,
    qtdeEstrelas: number,
) {
    await addDoc(collection(banco, "avaliacoes"), {
        idFilme,
        titulo,
        comentario,
        qtdeEstrelas,
    });
}

export async function pegarFilmes() {
    const resposta = await getDocs(collection(banco, "filmes"));
    const filmes = resposta.docs.map((doc) => {
        return { id: doc.id, titulo: doc.get("titulo"), estrelas: doc.get("estrelas"), qtdeAvaliacoes: doc.get("qtdeAvaliacoes")};
    });
    return filmes
}
