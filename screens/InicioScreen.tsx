// screens/InicioScreen.tsx
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button, 
  FlatList, 
  Image, 
  ActivityIndicator, 
  StyleSheet, 
  Alert,
  TouchableOpacity
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Receta } from '../types';
import { buscarRecetas } from '../services/api';
import { guardarRecetasCache, obtenerRecetasCache } from '../services/storage';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Inicio'>;
};

export default function InicioScreen({ navigation }: Props) {
  const [query, setQuery] = useState('');
  const [recetas, setRecetas] = useState<Receta[]>([]);
  const [loading, setLoading] = useState(false);

  // Cargar la caché al abrir la app por si no hay internet
  useEffect(() => {
    cargarCache();
  }, []);

  const cargarCache = async () => {
    const recetasGuardadas = await obtenerRecetasCache();
    if (recetasGuardadas.length > 0) {
      setRecetas(recetasGuardadas);
    }
  };

  const manejarBusqueda = async () => {
    if (!query.trim()) {
      Alert.alert('Atención', 'Ingresa un ingrediente o nombre de receta.');
      return;
    }

    setLoading(true);
    try {
      const resultados = await buscarRecetas(query);
      if (resultados.length === 0) {
        Alert.alert('Sin resultados', 'No se encontraron recetas con ese nombre.');
        setRecetas([]);
      } else {
        setRecetas(resultados);
        await guardarRecetasCache(resultados); // Guardamos en caché para uso offline
      }
    } catch (error) {
      Alert.alert('Error de red', 'Mostrando las últimas recetas consultadas.');
      cargarCache(); // Si falla el internet, cargamos la caché
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Receta }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('Detalle', { idMeal: item.idMeal })}
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.imagen} />
      <View style={styles.info}>
        <Text style={styles.titulo}>{item.strMeal}</Text>
        <Text style={styles.categoria}>{item.strCategory}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.buscadorContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ej. Chicken, Beef, Pasta..."
          value={query}
          onChangeText={setQuery}
        />
        <Button title="Buscar" onPress={manejarBusqueda} />
      </View>
      
      {/* --- BOTÓN NUEVO AQUÍ --- */}
      <View style={{ marginBottom: 10 }}>
        <Button title="❤️ Ver mis Favoritos" color="#FF9800" onPress={() => navigation.navigate('Favoritos')} />
      </View>
      {/* ------------------------ */}

      {/* Indicador de carga pedido en la rúbrica */}
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={recetas}
          keyExtractor={(item) => item.idMeal}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f5f5f5' },
  buscadorContainer: { flexDirection: 'row', marginBottom: 10 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', marginRight: 10, paddingHorizontal: 10, borderRadius: 5, backgroundColor: '#fff' },
  card: { flexDirection: 'row', backgroundColor: '#fff', marginBottom: 10, borderRadius: 8, overflow: 'hidden', elevation: 2 },
  imagen: { width: 100, height: 100 },
  info: { flex: 1, padding: 10, justifyContent: 'center' },
  titulo: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  categoria: { fontSize: 14, color: '#666' }
});