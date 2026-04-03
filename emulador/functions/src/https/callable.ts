import {onCall} from "firebase-functions/https";
import {auth, firestore} from "../config";

function censurar(texto: string): string {
  const palavroes = [
    "porra",
    "caralho",
    "merda",
    "bosta",
    "cacete",
    "puta",
    "puto",
    "fdp",
    "filho da puta",
    "desgraça",
    "desgraçado",
    "inferno",
    "droga",
    "idiota",
    "imbecil",
    "otário",
    "babaca",
    "arrombado",
    "viado",
    "corno",
  ];

  const palavrasEscapadas = palavroes.map((p) =>
    p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  ); // faz com que o regex entenda esses caracteres como texto comum.

  const padrao = new RegExp(`\\b(${palavrasEscapadas.join("|")})\\b`, "gi");
  // junta as paralavras de lista com |.

  return texto.replace(padrao, (match) => "#".repeat(match.length));
  // match é cada palavra encontrada.
}

const limpaTexto = onCall({cors: true}, async (param) => {
  const textoSujo = param.data;
  const textoLimpo = censurar(textoSujo.trim())
    .replace(":)", "😁")
    .replace(":(", "😞");
  return textoLimpo;
});

const mudaEmail = onCall({cors: true}, async (param) => {
  const {uid, novoEmail, senha} = param.data;
  const colecaoUsuarios = firestore.collection("usuarios");
  const antigoUsuario = await auth.getUser(uid);
  const novoUsuario = await auth.createUser({
    displayName: antigoUsuario.displayName,
    email: novoEmail,
    password: senha,
  });
  const antigoDocumento = await colecaoUsuarios.doc(uid).get();
  await colecaoUsuarios
    .doc(novoUsuario.uid)
    .update({numero: antigoDocumento.data()?.numero});
  await auth.revokeRefreshTokens(uid);
  await auth.deleteUser(uid);
});

export default {limpaTexto, mudaEmail};
