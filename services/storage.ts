// services/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Receta } from '../types';


const CACHE_KEY = '@recetas_cache';


export const guardarRecetasCache = async (recetas: Receta[]) => {
  try {
    const jsonValue = JSON.stringify(recetas);
    await AsyncStorage.setItem(CACHE_KEY, jsonValue);
  } catch (error) {
    console.error("Error guardando en caché local:", error);
  }
};


export const obtenerRecetasCache = async (): Promise<Receta[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(CACHE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error("Error leyendo la caché local:", error);
    return [];
  }
};