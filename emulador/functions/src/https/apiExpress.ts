import {Timestamp} from "firebase-admin/firestore";
import {auth, firestore} from "../config";
import {logger} from "firebase-functions";
import express from "express";
import {onRequest} from "firebase-functions/https";

const app = express();

const colecaoEventos = firestore.collection("eventos");

app.use(async function validarToken(req, res, next) {
  if (!req.headers.authorization) {
    res.status(403).send();
    return;
  }
  try {
    const token = req.headers.authorization.split("Bearer")[1].trim();
    await auth.verifyIdToken(token);
    next();
  } catch (error) {
    res.status(403).send();
    return;
  }
});


app.post("/criar", async (request, response) => {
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

app.get("/pegar", async (request, response) => {
  try {
    const snapshot = await colecaoEventos.get();
    const documentos = snapshot.docs.map((doc)=>doc.data());
    response.status(200).json(documentos);
  } catch (error) {
    logger.log(error);
    response.status(500).send();
  }
});

app.get("pegarPorId/:id", async (request, response) => {
  try {
    const id = request.params.id;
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

app.delete("excluir/:id", async (request, response)=>{
  try {
    const id = request.params.id;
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

app.put("atualizar/:id", async (request, response) => {
  try {
    const id = request.params.id;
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

export default onRequest({cors: true}, app);
