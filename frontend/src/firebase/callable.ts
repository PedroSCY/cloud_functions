import { addDoc, collection } from "firebase/firestore";
import { pegarFuncao, banco } from "./config";

export const limpaTexto = pegarFuncao("callable-limpaTexto")
export const mudaEmail = pegarFuncao("callable-mudaEmail")

export async function criarPost(texto:string) {
  await addDoc(collection(banco,"posts"), {texto})
}