// types/index.ts

export type RootStackParamList = {
  Inicio: undefined; 
  Detalle: { idMeal: string }; 
  Favoritos: undefined; // <-- Agregamos esta línea
};

export interface Receta {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strMealThumb: string;
  strInstructions?: string;
  [key: string]: any; 
}


export interface Favorito {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  imagenLocal?: string | null; 
}