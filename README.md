# 🍲 Mis Recetas App

Aplicación móvil desarrollada en React Native (Expo) para la búsqueda y gestión de recetas de cocina, consumiendo la API pública de TheMealDB.

## 🚀 Características Principales

*   **Búsqueda de recetas:** Permite buscar recetas por ingrediente o nombre (en inglés).
*   **Modo Offline (Caché):** Utiliza `AsyncStorage` para guardar la última búsqueda exitosa. Si el dispositivo se queda sin conexión, la aplicación mostrará los datos cacheados.
*   **Detalle de la receta:** Muestra imagen, categoría, lista de ingredientes con sus medidas y las instrucciones de preparación.
*   **Gestión de Favoritos (Nube):** Se ha elegido **Firebase (Firestore)** como tecnología para persistir las recetas favoritas en la nube.
*   **Cámara y Galería:** Permite al usuario tomar una foto o elegir una de la galería (solicitando los permisos nativos correspondientes) para asociarla a la receta antes de guardarla en Firebase.
*   **Actualización en tiempo real:** La pantalla de favoritos refleja los cambios (agregar/eliminar) en tiempo real gracias a los listeners de Firestore.

## 🛠️ Tecnologías Utilizadas

*   React Native / Expo
*   TypeScript
*   React Navigation (Native Stack)
*   Firebase (Firestore)
*   Expo Image Picker / Expo Camera
*   AsyncStorage

## 📱 Cómo ejecutar el proyecto

1. Clonar el repositorio.
2. Instalar las dependencias con `npm install`.
3. Ejecutar la aplicación con `npx expo start`.
4. Escanear el código QR con la app de Expo Go o presionar `a` para abrir en el emulador de Android.