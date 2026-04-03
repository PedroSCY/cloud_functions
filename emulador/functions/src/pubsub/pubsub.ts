import {PubSub} from "@google-cloud/pubsub";
import {logger} from "firebase-functions";
import {onCall} from "firebase-functions/https";
import {onMessagePublished} from "firebase-functions/pubsub";
import {firestore} from "../config";
import {FieldValue} from "firebase-admin/firestore";

const cliente = new PubSub();

const publicarMensagem = onCall({cors: true}, async (param) => {
  const {topico, mensagem} = param.data;
  try {
    const id = await cliente
      .topic(topico)
      .publishMessage({attributes: mensagem});
    const texto = `Mensagem ${id} publicada em ${topico}`;
    logger.info(texto);
    return texto;
  } catch (e: any) {
    const texto = e.message;
    logger.error(texto);
    return texto;
  }
});

const observaNotificacao = onMessagePublished(
  "notificacao",
  async (mensagemPublicada) => {
    const {idUsuario, numeroSorte} =
            mensagemPublicada.data.message.attributes;
    const colecaoNotificacoes = firestore.collection("notificacoes");
    const documento = colecaoNotificacoes.doc(idUsuario);

    try {
      await documento.set(
        {
          notificacoes: FieldValue.arrayUnion({
            numeroSorte,
            status: "Não lida",
          }),
        },
        {merge: true},
      );
    } catch (e: any) {
      logger.error(e.message);
    }
  },
);

async function mudaPedido(idPedido: string, status: string, qtde?: string) {
  const documento = firestore.collection("pedidos").doc(idPedido);
  if (qtde) {
    const obj = {status, qtde};
    await documento.set(obj);
    return;
  }
  logger.info(`Pedido ${idPedido} : ${status} `);
  await documento.update({status});
}

function avancaEtapa(topico:string, idPedido:string) {
  setTimeout(async () => {
    await cliente
      .topic(topico)
      .publishMessage({attributes: {idPedido}});
  }, 5000);
}

const observaPedidoEstoque = onMessagePublished(
  "pedido",
  async (mensagemPublicada) => {
    const {qtde} = mensagemPublicada.data.message.attributes;
    logger.info("Atualização do estoque está sendo feita");
    (await firestore.collection("estoque").get()).forEach( async (doc) => {
      await doc.ref.update({disponivel: FieldValue.increment(-qtde)});
    },
    );
  },
);


const observaPedido = onMessagePublished(
  "pedido",
  async (mensagemPublicada) => {
    const {idPedido, qtde} = mensagemPublicada.data.message.attributes;
    await mudaPedido(idPedido, "EM ANÁLISE", qtde);
    avancaEtapa("separacao", idPedido);
  },
);

const observaSeparacao = onMessagePublished(
  "separacao",
  async (mensagemPublicada) => {
    const {idPedido} = mensagemPublicada.data.message.attributes;
    await mudaPedido(idPedido, "EM SEPARAÇÃO");
    avancaEtapa("transporte", idPedido );
  },
);

const observaTransporte = onMessagePublished(
  "transporte",
  async (mensagemPublicada) => {
    const {idPedido} = mensagemPublicada.data.message.attributes;
    await mudaPedido(idPedido, "EM TRANSPORTE");
    avancaEtapa("entregue", idPedido );
  },
);

const observaEntregue = onMessagePublished(
  "entregue",
  async (mensagemPublicada) => {
    const {idPedido} = mensagemPublicada.data.message.attributes;
    await mudaPedido(idPedido, "ENTREGUE");
  },
);

export default {
  publicarMensagem,
  observaNotificacao,
  observaPedido,
  observaSeparacao,
  observaTransporte,
  observaEntregue,
  observaPedidoEstoque,
};
