// screens/DetalleScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator, StyleSheet, Alert, Button } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { RootStackParamList, Receta, Favorito } from '../types';
import { obtenerDetalleReceta } from '../services/api';
import { guardarFavorito } from '../services/firestore';

type Props = {
  route: RouteProp<RootStackParamList, 'Detalle'>;
};

export default function DetalleScreen({ route }: Props) {
  const { idMeal } = route.params;
  const [receta, setReceta] = useState<Receta | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageUri, setImageUri] = useState<string | null>(null); 

  useEffect(() => {
    cargarDetalle();
  }, [idMeal]);

  const cargarDetalle = async () => {
    try {
      const data = await obtenerDetalleReceta(idMeal);
      if (data) setReceta(data);
      else Alert.alert('Error', 'No se pudo encontrar el detalle.');
    } catch (error) {
      Alert.alert('Error de red', 'Hubo un problema al cargar el detalle.');
    } finally {
      setLoading(false);
    }
  };

  const obtenerIngredientes = (recetaData: Receta) => {
    let ingredientes = [];
    for (let i = 1; i <= 20; i++) {
      const ingrediente = recetaData[`strIngredient${i}`];
      const medida = recetaData[`strMeasure${i}`];
      if (ingrediente && ingrediente.trim() !== '') {
        ingredientes.push(`${ingrediente} - ${medida}`);
      }
    }
    return ingredientes;
  };

  
  
  const tomarFoto = async () => {
    
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert('Permiso denegado', 'Necesitas dar permisos de cámara para tomar una foto.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync();
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const elegirDeGaleria = async () => {
    
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert('Permiso denegado', 'Necesitas dar permisos de galería para elegir una foto.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync();
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  
  const guardarEnFavoritos = async () => {
    if (!receta) return;
    
    
    const nuevoFavorito: Favorito = {
      idMeal: receta.idMeal,
      strMeal: receta.strMeal,
      strMealThumb: receta.strMealThumb,
      imagenLocal: imageUri, 
    };

    try {
      await guardarFavorito(nuevoFavorito);
      Alert.alert('¡Éxito!', 'Receta guardada en favoritos correctamente.');
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar la receta en la nube.');
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={{marginTop: 10}}>Cargando receta...</Text>
      </View>
    );
  }

  if (!receta) return <View style={styles.center}><Text>No hay información disponible.</Text></View>;

  const listaIngredientes = obtenerIngredientes(receta);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: receta.strMealThumb }} style={styles.imagen} />
      <Text style={styles.titulo}>{receta.strMeal}</Text>
      <Text style={styles.categoria}>Categoría: {receta.strCategory}</Text>

      {/* --- BOTONES NUEVOS --- */}
      <View style={styles.botonesContainer}>
        <Button title="📸 Tomar Foto" onPress={tomarFoto} color="#4CAF50" />
        <View style={{ width: 10 }} />
        <Button title="🖼️ Galería" onPress={elegirDeGaleria} color="#2196F3" />
      </View>
      
      {/* Si hay una foto seleccionada, la mostramos antes de guardar */}
      {imageUri && (
        <View style={styles.fotoContainer}>
          <Text style={styles.subtitulo}>Tu foto asociada:</Text>
          <Image source={{ uri: imageUri }} style={styles.fotoPropia} />
        </View>
      )}

      <View style={styles.favoritoBtn}>
        <Button title="⭐ Guardar en Favoritos" onPress={guardarEnFavoritos} color="#FF9800" />
      </View>
      {/* ------------------------ */}

      <Text style={styles.subtitulo}>Ingredientes:</Text>
      {listaIngredientes.map((item, index) => (
        <Text key={index} style={styles.texto}>• {item}</Text>
      ))}

      <Text style={styles.subtitulo}>Instrucciones:</Text>
      <Text style={styles.texto}>{receta.strInstructions}</Text>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imagen: { width: '100%', height: 250, borderRadius: 10, marginBottom: 15 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 5, textAlign: 'center' },
  categoria: { fontSize: 16, color: '#666', marginBottom: 15, textAlign: 'center', fontStyle: 'italic' },
  subtitulo: { fontSize: 20, fontWeight: 'bold', marginTop: 15, marginBottom: 5, color: '#333' },
  texto: { fontSize: 16, lineHeight: 24, marginBottom: 5, color: '#444' },
  botonesContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 15 },
  fotoContainer: { alignItems: 'center', marginBottom: 15 },
  fotoPropia: { width: 150, height: 150, borderRadius: 10, marginTop: 10 },
  favoritoBtn: { marginBottom: 20 }
});