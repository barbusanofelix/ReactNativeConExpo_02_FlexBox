// versiones/ListaTareas.js
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList,
  SafeAreaView // 👈 Importamos el protector de pantalla
} from 'react-native';

export default function ListaTareas({ nombreArchivo }) {
  
  // 🧠 [ZONA DE LÓGICA - ARRIBA]
  const [textoTarea, setTextoTarea] = useState('');
  const [listaTareas, setListaTareas] = useState([]);

  // Función tradicional para añadir elementos al array
  function agregarTarea() {
    if (textoTarea.trim() === '') return; // Si el usuario no escribió nada, salimos

    // Creamos una nueva lista copiando la anterior con el Spread Operator (...)
    setListaTareas([
      ...listaTareas,
      { id: Date.now().toString(), valor: textoTarea }
    ]);

    setTextoTarea(''); // Limpiamos el cajón de texto
  }

  // 🎨 [ZONA DEL RETURN - ABAJO]
  return (
    // Cambiamos el View principal por SafeAreaView para proteger los bordes de tu Android
    <SafeAreaView style={styles.container}>
      
      <Text style={styles.titulo}>Mis Tareas Pendientes</Text>

      {/* Formulario de entrada: Caja de texto + Botón verde */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe una tarea..."
          placeholderTextColor="#9ca3af"
          value={textoTarea}
          onChangeText={setTextoTarea} // Guarda la letra que pulses directamente
        />
        <TouchableOpacity style={styles.botonAgregar} onPress={agregarTarea}>
          <Text style={styles.textoBotonAgregar}>+</Text>
        </TouchableOpacity>
      </View>

      {/* El motor de listas optimizadas de React Native */}
      <FlatList
        data={listaTareas}
        keyExtractor={(item) => item.id}
        renderItem={function({ item }) { // Definición tradicional dentro del bucle
          return (
            <View style={styles.tareaItem}>
              <Text style={styles.tareaTexto}>{item.valor}</Text>
            </View>
          );
        }}
        style={styles.lista}
      />

      {/* Etiqueta flotante con el nombre del archivo */}
      <View style={styles.etiquetaContenedor}>
        <Text style={styles.etiquetaTexto}>Vista activa: {nombreArchivo}</Text>
      </View>

    </SafeAreaView>
  );
}

// 🎨 [ZONA DE ESTILOS]
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 20,
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',       // Coloca input y botón en la misma línea
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    flex: 1,                    // El input estira todo lo que puede
    backgroundColor: '#ffffff',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    fontSize: 16,
    marginRight: 10,
    color: '#111827'
  },
  botonAgregar: {
    backgroundColor: '#10b981', // Verde esmeralda
    width: 50,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotonAgregar: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  lista: {
    flex: 1,
  },
  tareaItem: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 1,              // Sutil sombra para Android
  },
  tareaTexto: {
    fontSize: 16,
    color: '#374151',
  },
  etiquetaContenedor: { position: 'absolute', bottom: 35, alignSelf: 'center', backgroundColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  etiquetaTexto: { fontSize: 12, color: '#6b7280', fontFamily: 'monospace' },
});

