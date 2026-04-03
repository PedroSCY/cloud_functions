import {auth, logger} from "firebase-functions/v1";
import {firestore} from "../config";
import {HttpsError} from "firebase-functions/https";
import {
  beforeUserCreated,
  beforeUserSignedIn,
} from "firebase-functions/identity";

const aoCriar = auth.user().onCreate( async (usuario)=>{
  const {uid, email} = usuario;
  await firestore.doc(`/usuarios/${uid}`).set({uid, email, numero: 85});
  logger.info(`${email} cadastrado`);
  return;
});

const aoDeletar = auth.user().onDelete(async (usuario)=> {
  const {uid, email} = usuario;
  await firestore.doc(`/usuarios/${uid}`).delete();
  logger.info(`${email} deletado`);
});

const antesDeCriar = beforeUserCreated((evento) => {
  const {email} = evento.data!;
  if (!email?.includes("@gmail.com")) {
    throw new HttpsError("invalid-argument", "E-mail invalido");
  }
});

const antesDoLogin = beforeUserSignedIn((evento) => {
  const {emailVerified} = evento.data!;
  if (!emailVerified) {
    // throw new HttpsError("invalid-argument", "E-mail não verificado");
    logger.error("Email não verificado");
  }
});

// const antesDeCriar = auth.user().beforeCreate((usuario) => {
//   const {email} = usuario;
//   if (!email?.includes("@gmail.com")) {
//     throw new HttpsError("invalid-argument", "E-mail invalido");
//   }
// });

// const antesDoLogin = auth.user().beforeSignIn((usuario) => {
//   const {emailVerified} = usuario;
//   if (!emailVerified) {
//     // throw new HttpsError("invalid-argument", "E-mail não verificado");
//     logger.error("Email não verificado");
//   }
// });

export default {aoCriar, aoDeletar, antesDeCriar, antesDoLogin};
