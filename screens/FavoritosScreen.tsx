// screens/FavoritosScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, Button, Alert } from 'react-native';
import { Favorito } from '../types';
import { suscribirFavoritos, eliminarFavorito } from '../services/firestore';

export default function FavoritosScreen() {
  const [favoritos, setFavoritos] = useState<Favorito[]>([]);

  useEffect(() => {
    // Escuchamos la base de datos en tiempo real
    const unsubscribe = suscribirFavoritos((data) => {
      setFavoritos(data);
    });
    
    // Apagamos el listener si el usuario sale de la pantalla
    return () => unsubscribe(); 
  }, []);

  const confirmarEliminacion = (idMeal: string) => {
    Alert.alert(
      "Eliminar Favorito",
      "¿Estás seguro que deseas eliminar esta receta de tus favoritos?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Eliminar", onPress: () => borrar(idMeal), style: "destructive" }
      ]
    );
  };

  const borrar = async (idMeal: string) => {
    try {
      await eliminarFavorito(idMeal);
    } catch (error) {
      Alert.alert('Error', 'No se pudo eliminar la receta.');
    }
  };

  const renderItem = ({ item }: { item: Favorito }) => (
    <View style={styles.card}>
      {/* Mostramos la foto del usuario si existe, si no, mostramos la de la API */}
      <Image 
        source={{ uri: item.imagenLocal ? item.imagenLocal : item.strMealThumb }} 
        style={styles.imagen} 
      />
      <View style={styles.info}>
        <Text style={styles.titulo}>{item.strMeal}</Text>
        <Button title="🗑️ Eliminar" color="#F44336" onPress={() => confirmarEliminacion(item.idMeal)} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {favoritos.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.textoVacio}>No tienes recetas favoritas aún.</Text>
        </View>
      ) : (
        <FlatList
          data={favoritos}
          keyExtractor={(item) => item.idMeal}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  textoVacio: { fontSize: 18, color: '#666' },
  card: { flexDirection: 'row', backgroundColor: '#fff', marginBottom: 15, borderRadius: 8, overflow: 'hidden', elevation: 3 },
  imagen: { width: 120, height: 120 },
  info: { flex: 1, padding: 10, justifyContent: 'space-around' },
  titulo: { fontSize: 16, fontWeight: 'bold' }
});