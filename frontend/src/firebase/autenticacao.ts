import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { auth } from "./config"

export async function cadastrarUsuario( email:string, senha:string) {
  await createUserWithEmailAndPassword(auth, email, senha)
}

export async function logarUsuario(email:string, senha:string) {
  await signInWithEmailAndPassword(auth, email, senha)
  return auth.currentUser
}

export async function logoutUsuario() {
  await signOut(auth)
}