import {initializeApp} from "firebase/app"
import { connectAuthEmulator, getAuth } from "firebase/auth"
import {getFirestore, connectFirestoreEmulator} from "firebase/firestore"
import {getFunctions, connectFunctionsEmulator, httpsCallable} from "firebase/functions"

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

const app = initializeApp(firebaseConfig);

export default app

export const auth = getAuth()
// connectAuthEmulator(auth, "http://localhost:9099")

export const banco = getFirestore();
// connectFirestoreEmulator(banco, "localhost", 8080)

const functions = getFunctions();
// connectFunctionsEmulator(functions, "localhost", 5001)
export const pegarFuncao = (nome:string) => httpsCallable(functions, nome)