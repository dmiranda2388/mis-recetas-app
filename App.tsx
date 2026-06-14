// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import InicioScreen from './screens/InicioScreen';
import DetalleScreen from './screens/DetalleScreen';
import FavoritosScreen from './screens/FavoritosScreen'; 

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={InicioScreen} options={{ title: 'Mis Recetas' }} />
        <Stack.Screen name="Detalle" component={DetalleScreen} options={{ title: 'Detalle de la Receta' }} />
        <Stack.Screen name="Favoritos" component={FavoritosScreen} options={{ title: 'Mis Favoritos' }} /> 
      </Stack.Navigator>
    </NavigationContainer>
  );
}