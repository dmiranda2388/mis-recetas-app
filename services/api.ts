// services/api.ts
import { Receta } from '../types';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';


export const buscarRecetas = async (nombre: string): Promise<Receta[]> => {
  try {
    const response = await fetch(`${BASE_URL}/search.php?s=${nombre}`);

    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();


    if (!data.meals) {
      return []; 
    }

    return data.meals;
  } catch (error) {
    
    console.error("Error de red o de ejecución en buscarRecetas:", error);
    throw error; 
  }
};

export const obtenerDetalleReceta = async (idMeal: string): Promise<Receta | null> => {
  try {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${idMeal}`);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();

    if (!data.meals || data.meals.length === 0) {
      return null;
    }

    return data.meals[0];
  } catch (error) {
    console.error("Error de red o de ejecución en obtenerDetalleReceta:", error);
    throw error;
  }
};