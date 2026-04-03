import {firestore} from "../config";
import {logger} from "firebase-functions";
import {onSchedule} from "firebase-functions/scheduler";

const limpaNovidades = onSchedule("0 0 1 */2 *", async () => {
  const colecaoNovidades = firestore.collection("novidades");
  const documentos = await colecaoNovidades.get();
  const dataAtual = (Date.now() / 1000) | 0;
  documentos.forEach(async (doc) => {
    const dados = doc.data();
    const dataExpiracao = dados.expiraEm.seconds;
    if (dataExpiracao < dataAtual) {
      logger.info(`O filme ${dados.titulo} não é mais novidade`);
      await colecaoNovidades.doc(doc.id).delete();
    }
  });
});

// const backup = onSchedule("* * * * SUN", async () => {
//   const nomeBucket = process.env.GCP_BUCKET;
//   const idProjeto = process.env.PROJECT_ID;

//   const cliente = new firestoreGCP.v1.FirestoreAdminClient();

//   await cliente.exportDocuments({
//     name: cliente.databasePath(idProjeto!, "(default)"),
//     outputUriPrefix: `gs://${nomeBucket!}`,
//     collectionIds: [],
//   });

//   logger.info("Backup finalizado!");
// });


export default {limpaNovidades};
