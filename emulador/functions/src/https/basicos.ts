import {logger} from "firebase-functions";
import {onRequest} from "firebase-functions/https";

const olaMundo = onRequest((request, response) => {
  logger.info("ola logs!", {structuredData: true});
  logger.error("um erro!");
  logger.warn("um aviso!");
  logger.log("um log");
  response.send("Olá! do Firebase!");
});

const olaHTML = onRequest((request, response) => {
  response.status(200).send("<h1> olá HTML </h1>");
});

const olaJSON = onRequest((request, response) => {
  const usuario = {
    nome: "josé",
    idade: 45,
    pro: true,
    id: 123456789,
  };
  response.json(usuario);
});

const parametrosQuery = onRequest((request, response) => {
  const params = request.query;
  logger.info(params);
  response.send(params);
});

const parametrosRota = onRequest((request, response) => {
  const params = request.params[0].split("/");
  logger.info(params);
  response.send(params);
});

const verboEspecifico = onRequest((request, response) => {
  const verbo = "POST";
  if (request.method === verbo) {
    response.status(200).send(`${verbo} recebido`);
  } else {
    response
      .status(500)
      .send(`${request.method} recebido, mas esperava ${verbo}`);
  }
});

export default {
  olaMundo,
  olaHTML,
  olaJSON,
  parametrosQuery,
  parametrosRota,
  verboEspecifico,
};
