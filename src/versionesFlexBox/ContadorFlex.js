// versiones/ContadorFlex.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function ContadorFlex({ nombreArchivo }) {
  const [puntos, setPuntos] = useState(0);

  return (
    <View style={styles.container}>
      
      {/* 1. SECCIÓN SUPERIOR: El Marcador */}
      <View style={styles.zonaMarcador}>
        <Text style={styles.puntosText}>{puntos}</Text>
        <Text style={styles.subtitulo}>Puntos Totales</Text>
      </View>

      {/* 2. SECCIÓN INFERIOR: Los Botones en Fila */}
      <View style={styles.zonaBotones}>
        
        {/* Botón Restar */}
        <TouchableOpacity 
          style={[styles.boton, styles.botonRestar, puntos === 0 && styles.botonApagado]} 
          onPress={() => setPuntos(puntos - 1)}
          disabled={puntos === 0}
        >
          <Text style={styles.textoBoton}>- Restar</Text>
        </TouchableOpacity>

        {/* Botón Sumar */}
        <TouchableOpacity 
          style={[styles.boton, styles.botonSumar]} 
          onPress={() => setPuntos(puntos + 1)}
        >
          <Text style={styles.textoBoton}>+ Sumar</Text>
        </TouchableOpacity>

      </View>

      {/* Etiqueta de la versión */}
      <View style={styles.etiquetaContenedor}>
        <Text style={styles.etiquetaTexto}>Vista activa: {nombreArchivo}</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                 // Ocupa todo el alto de la pantalla
    backgroundColor: '#fff',
    paddingTop: 50,          // Espacio para no chocar con la parte de arriba del móvil
  },
  zonaMarcador: {
    flex: 2,                 // Le da 2 partes del espacio disponible (más grande)
    justifyContent: 'center',// Centra el número verticalmente en su zona
    alignItems: 'center',    // Centra el número horizontalmente en su zona
    backgroundColor: '#f3f4f6',
  },
  zonaBotones: {
    flex: 1,                 // Le da 1 parte del espacio (más pequeña que el marcador)
    flexDirection: 'row',    // 👈 ¡LA MAGIA! Pone los hijos en HORIZONTAL (Fila)
    justifyContent: 'space-around', // Distribuye los botones con espacio idéntico entre ellos
    alignItems: 'center',    // Centra los botones verticalmente dentro de su fila
    paddingHorizontal: 20,
  },
  boton: {
    flex: 1,                 // Hace que ambos botones crezcan para ocupar el mismo ancho
    marginHorizontal: 10,    // Separación entre los dos botones
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonSumar: { backgroundColor: '#10b981' },
  botonRestar: { backgroundColor: '#ef4444' },
  botonApagado: { backgroundColor: '#9ca3af', opacity: 0.5 },
  textoBoton: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  puntosText: { fontSize: 100, fontWeight: 'bold', color: '#1f2937' },
  subtitulo: { fontSize: 18, color: '#6b7280' },
  etiquetaContenedor: { position: 'absolute', bottom: 34, alignSelf: 'center', backgroundColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  etiquetaTexto: { fontSize: 12, color: '#6b7280', fontFamily: 'monospace' },
});