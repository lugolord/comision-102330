import { app } from './config'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'

export const auth = getAuth(app)

export const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password)
    return { ok: true }
  } catch (error) {
    return { ok: false, msg: 'Ocurrio un error al iniciar sesion' }
  }
}

export const logout = () => {
  return signOut(auth)
}

export const createUser = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    return userCredential.user
  } catch (error) {
    return error.message
  }
}
