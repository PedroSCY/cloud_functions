import {setGlobalOptions} from "firebase-functions";
import {initializeApp} from "firebase-admin/app";
initializeApp();
setGlobalOptions({maxInstances: 10});

// import basicos from "./https/basicos";
// import api from "./https/api";
import apiExpress from "./https/apiExpress";
import autenticacao from "./triggers/autenticacao";
import firestore from "./triggers/firestore";
import callable from "./https/callable";
import pubsub from "./pubsub/pubsub";
import schedule from "./schedule/schedule";

export {apiExpress, autenticacao, firestore, callable, pubsub, schedule};
