// services/firestore.ts
import { collection, doc, setDoc, deleteDoc, onSnapshot, query } from 'firebase/firestore';
import { db } from './firebaseConfig';
import { Favorito } from '../types';

const COLLECTION_NAME = 'favoritos';


export const guardarFavorito = async (favorito: Favorito) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, favorito.idMeal);
    await setDoc(docRef, favorito);
  } catch (error) {
    console.error("Error al guardar favorito: ", error);
    throw error;
  }
};


export const eliminarFavorito = async (idMeal: string) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, idMeal);
    await deleteDoc(docRef);
  } catch (error) {
    console.error("Error al eliminar favorito: ", error);
    throw error;
  }
};


export const suscribirFavoritos = (callback: (favoritos: Favorito[]) => void) => {
  const q = query(collection(db, COLLECTION_NAME));
  
  // onSnapshot escucha los cambios en la base de datos instantáneamente
  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    const favoritos: Favorito[] = [];
    querySnapshot.forEach((doc) => {
      favoritos.push(doc.data() as Favorito);
    });
    callback(favoritos);
  });
  
  
  return unsubscribe; 
};