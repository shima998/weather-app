import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { getFirestore, doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

const hasFirebase = () => !!firebaseConfig.apiKey

let app = null
let auth = null
let db = null

if (hasFirebase()) {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)
}

export { auth, db, hasFirebase }

export function onAuth(callback) {
  if (!auth) return () => {}
  return onAuthStateChanged(auth, callback)
}

export async function loginUser(email, password) {
  if (!auth) throw new Error('Firebase not configured')
  return signInWithEmailAndPassword(auth, email, password)
}

export async function registerUser(email, password) {
  if (!auth) throw new Error('Firebase not configured')
  return createUserWithEmailAndPassword(auth, email, password)
}

export async function logoutUser() {
  if (!auth) return
  return signOut(auth)
}

export async function getUserFavorites(uid) {
  if (!db) return []
  try {
    const ref = doc(db, 'users', uid)
    const snap = await getDoc(ref)
    if (snap.exists() && snap.data().favorites) {
      return snap.data().favorites
    }
    return []
  } catch { return [] }
}

export async function addFavoriteCity(uid, city) {
  if (!db) return
  const ref = doc(db, 'users', uid)
  try {
    await setDoc(ref, { favorites: arrayUnion(city) }, { merge: true })
  } catch { }
}

export async function removeFavoriteCity(uid, city) {
  if (!db) return
  const ref = doc(db, 'users', uid)
  try {
    await updateDoc(ref, { favorites: arrayRemove(city) })
  } catch { }
}
