// import {logger} from "firebase-functions";
import {
  onDocumentCreated,
  onDocumentDeleted,
  onDocumentUpdated,
  onDocumentWritten,
} from "firebase-functions/v2/firestore";
import {firestore} from "../config";
import {FieldValue, Timestamp} from "firebase-admin/firestore";
import {logger} from "firebase-functions";

const colecaoFilmes = firestore.collection("filmes");
const colecaoNovidades = firestore.collection("novidades");

function calcularEstrelas(props: {
    estrelasAtuais: number;
    estrelasAvalizacao: number;
    qtdeAvaliacoes: number | undefined;
    decremento?: boolean;
}) {
  if (!props.qtdeAvaliacoes) {
    return props.estrelasAvalizacao;
  }
  const estrelasTotais = props.estrelasAtuais * props.qtdeAvaliacoes;
  if (props.decremento) {
    return (
      (estrelasTotais - props.estrelasAvalizacao) /
            (props.qtdeAvaliacoes - 1)
    );
  } else {
    return (
      (estrelasTotais + props.estrelasAvalizacao) /
            (props.qtdeAvaliacoes + 1)
    );
  }
}

const aoCriarFilme = onDocumentCreated("/filmes/{id}", async (evento) => {
  const {data, params} = evento;
  const dados = data?.data();
  const id = params.id;
  await colecaoFilmes.doc(id).update({estrelas: 0});
  // const dataExpiracao = Date.now() + 3 * 24 * 60 * 60 * 1000;
  const dataExpiracao = Date.now() + 10 * 1000;
  if (dados?.titulo) {
    await colecaoNovidades.add({
      titulo: dados.titulo,
      expiraEm: Timestamp.fromMillis(dataExpiracao),
    });
  }
});

const aoCriarAvaliacao = onDocumentCreated(
  "/avaliacoes/{ai}",
  async (evento) => {
    const {data} = evento;
    const {idFilme, qtdeEstrelas} = data?.data() as {
            idFilme: string;
            qtdeEstrelas: number;
        };
    const snapshot = await colecaoFilmes.doc(idFilme).get();
    const dadosFilmes = snapshot.data();
    const params = {
      estrelasAtuais: +dadosFilmes?.estrelas,
      estrelasAvalizacao: qtdeEstrelas,
      qtdeAvaliacoes: +dadosFilmes?.qtdeAvaliacoes,
    };
    await colecaoFilmes.doc(idFilme).update({
      estrelas: calcularEstrelas(params),
      qtdeAvaliacoes: FieldValue.increment(1),
    });
  },
);

const aoDeletarAvaliacao = onDocumentDeleted(
  "/avaliacoes/{ai}",
  async (evento) => {
    const {data} = evento;
    const {idFilme, qtdeEstrelas} = data?.data() as {
            idFilme: string;
            qtdeEstrelas: number;
        };
    const snapshot = await colecaoFilmes.doc(idFilme).get();
    const dadosFilmes = snapshot.data();
    const params = {
      estrelasAtuais: +dadosFilmes?.estrelas,
      estrelasAvalizacao: qtdeEstrelas,
      qtdeAvaliacoes: +dadosFilmes?.qtdeAvaliacoes,
      decremento: true,
    };
    await colecaoFilmes.doc(idFilme).update({
      estrelas: calcularEstrelas(params),
      qtdeAvaliacoes: FieldValue.increment(-1),
    });
  },
);

const aoAlterarFilme = onDocumentUpdated("/filmes/{id}", async (evento) => {
  const {data} = evento;
  const dadosAntes = data?.before.data();
  const dadosDepois = data?.after.data();
  const texto = `A avaliação do filme ${dadosAntes?.titulo} 
  foi de ${dadosAntes?.estrelas} para ${dadosDepois?.estrelas}`;
  logger.info(texto);
});

const aoEscreverFilme = onDocumentWritten("filmes/{id}", async (evento) => {
  const colecaoHistorico = firestore.collection("historico");
  const {data, params} = evento;
  const dadosAntes = data?.before.data();
  const dadosDepois = data?.after.data();

  const pegaReferencia = async () => {
    const snapshot = await colecaoHistorico
      .where("idFilme", "==", params.id)
      .get();
    return snapshot.docs[0].ref;
  };

  if (dadosAntes && dadosDepois) {
    const dadosHistorico = {
      tipo: "EDIÇÃO",
      dados: {dadosAntes, dadosDepois},
    };
    const ref = await pegaReferencia();
    ref.update({alteracoes: FieldValue.arrayUnion(dadosHistorico)});
  } else if (!dadosAntes) {
    const dadosHistorico = {
      tipo: "CRIAÇÃO",
      dados: dadosDepois,
    };
    await colecaoHistorico.add({
      idFilme: params.id,
      alteracoes: [dadosHistorico],
    });
  } else if (!dadosDepois) {
    const dadosHistorico = {
      tipo: "EXCLUSÃO",
      dados: dadosAntes,
    };
    const ref = await pegaReferencia();
    ref.update({alteracoes: FieldValue.arrayUnion(dadosHistorico)});
  }
});

export default {
  aoCriarFilme,
  aoCriarAvaliacao,
  aoDeletarAvaliacao,
  aoAlterarFilme,
  aoEscreverFilme,
};
