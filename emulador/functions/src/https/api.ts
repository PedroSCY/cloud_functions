import {Timestamp} from "firebase-admin/firestore";
import {onRequest, Request} from "firebase-functions/https";
import {auth, firestore} from "../config";
import {logger} from "firebase-functions";

const colecaoEventos = firestore.collection("eventos");

async function validarToken(request:Request) {
  if (!request.headers.authorization) {
    return false;
  }
  try {
    const token = request.headers.authorization.split("Bearer")[1].trim();
    await auth.verifyIdToken(token);
    return true;
  } catch (error) {
    return false;
  }
}

const criar = onRequest({cors: true}, async (request, response) => {
  if (request.method !== "POST") {
    response.status(405).send();
    return;
  }

  if (!(await validarToken(request))) {
    response.status(403).send();
    return;
  }

  try {
    const dados = JSON.parse(request.body);
    if (!(dados.nome && dados.local && dados.data)) {
      throw new Error;
    }

    const evento = {
      nome: dados.nome,
      local: dados.local,
      data: Timestamp.fromMillis(dados.data),
    };

    await colecaoEventos.add(evento);
    response.status(201).send();
  } catch (error) {
    logger.error(error);
    response.status(500).send();
  }
});

const pegar = onRequest({cors: true}, async (request, response) => {
  if (request.method !== "GET") {
    response.status(405).send();
    return;
  }

  if (!(await validarToken(request))) {
    response.status(403).send();
    return;
  }

  try {
    const snapshot = await colecaoEventos.get();
    const documentos = snapshot.docs.map((doc)=>doc.data());
    response.status(200).json(documentos);
  } catch (error) {
    logger.log(error);
    response.status(500).send();
  }
});

const pegarPorId = onRequest({cors: true}, async (request, response) => {
  if (request.method !== "GET") {
    response.status(405).send();
    return;
  }

  if (!(await validarToken(request))) {
    response.status(403).send();
    return;
  }

  try {
    const id = request.params[0];
    const documento = await colecaoEventos.doc(id).get();

    if (!documento.exists) {
      response.status(404).send();
      return;
    }
    response.status(200).json(documento.data());
  } catch (error) {
    logger.log(error);
    response.status(500).send();
  }
});

const excluir = onRequest({cors: true}, async (request, response)=>{
  if (request.method !== "DELETE") {
    response.status(405).send();
    return;
  }

  if (!(await validarToken(request))) {
    response.status(403).send();
    return;
  }

  try {
    const id = request.params[0];
    const documento = await colecaoEventos.doc(id).get();

    if (!documento.exists) {
      response.status(404).send();
      return;
    }

    await colecaoEventos.doc(id).delete();

    response.status(200).send();
  } catch (error) {
    logger.log(error);
    response.status(500).send();
  }
});

const atualizar = onRequest({cors: true}, async (request, response) => {
  if (request.method !== "PUT") {
    response.status(404).send();
  }

  if (!(await validarToken(request))) {
    response.status(403).send();
    return;
  }

  try {
    const id = request.params[0];
    const documento = await colecaoEventos.doc(id).get();

    if (!documento.exists) {
      response.status(404).send();
      return;
    }

    const dados = JSON.parse(request.body);

    if (!(dados.nome && dados.local && dados.data)) {
      response.status(400).send();
    }

    const evento = {...dados, data: Timestamp.fromMillis(dados.data)};

    await colecaoEventos.doc(id).update(evento);
    response.status(200).send();
  } catch (error) {
    logger.log(error);
    response.status(500).send();
  }
});

export default {criar, pegar, pegarPorId, excluir, atualizar};
