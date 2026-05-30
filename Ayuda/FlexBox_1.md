## Introduccion
El último concepto básico fundamental que necesitas dominar antes de saltar a las listas es organizar elementos en la pantalla. En el desarrollo móvil no usamos márgenes locos ni tablas; todo el universo de React Native se organiza con Flexbox.

Vamos a crear una estructura básica para entender cómo alinear cosas en horizontal y vertical.

### 🟢 Nivel 1.5: El control del espacio (Flexbox Básico)
En tu teléfono actual, todo está centrado porque el contenedor principal tiene justifyContent: 'center' y alignItems: 'center'. Pero, ¿qué pasa si queremos poner dos botones, uno al lado del otro, en la misma fila?

Vamos a crear una versión limpia para experimentar con el espacio. Crea un archivo nuevo en tu carpeta de versiones llamado ContadorFlex.js (o modifica tu archivo actual) con este código:

---
```js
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
    backgroundColor: '#1b5bda',
  },
  zonaBotones: {
    flex: 1,                 // Le da 1 parte del espacio (más pequeña que el marcador)
    flexDirection: 'column',    // 👈 ¡LA MAGIA! Pone los hijos en HORIZONTAL (Fila)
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
  puntosText: { fontSize: 100, fontWeight: 'bold', color: '#1e5db4' },
  subtitulo: { fontSize: 18, color: '#6b7280' },
  etiquetaContenedor: { position: 'absolute', bottom: 20, alignSelf: 'center', backgroundColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  etiquetaTexto: { fontSize: 12, color: '#6b7280', fontFamily: 'monospace' },
});
```
---

## 🧠 Destripando el espacio:
 ¿Por qué se ve así?Si miras la pantalla de tu móvil ahora, verás que el marcador gris ocupa casi toda la pantalla arriba, y los botones se han colocado abajo, uno al lado del otro perfectamente alineados.  
 Aquí están los dos trucos básicos que lo hacen posible:  
 
 ### 1. El reparto proporcional (flex: 2 y flex: 1)  
 El contenedor principal (container) mide el 100% de la pantalla. Dentro tiene dos hijos: zonaMarcador y zonaBotones.Sumamos sus flex: $2 + 1 = 3$ partes en total.zonaMarcador se queda con $\frac{2}{3}$ de la pantalla (el 66%).zonaBotones se queda con $\frac{1}{3}$ de la pantalla (el 33%).  
 
 Así consigues que los diseños se adapten a cualquier tamaño de pantalla de teléfono de forma automática.   
 
 ### 2. Romper la columna (flexDirection: 'row')  
 Por defecto, React Native coloca todo como una torre (en columna, uno abajo de otro). Al poner flexDirection: 'row' en zonaBotones, le dices al teléfono: "A partir de aquí, todo lo que meta dentro de esta caja se coloca de izquierda a derecha".


##  🟢 Nivel 2: La Lista de Tareas (Inputs y Scroll)
Para empezar este nivel con buen pie, vamos a solucionar ese problema de pantallas usando una herramienta nativa vital: `SafeAreaView`. Este componente detecta automáticamente dónde terminan las zonas "peligrosas" del teléfono (como el notch de la cámara de arriba o la barra de navegación de abajo) y empuja tu contenido hacia dentro para que nunca se corte.

Como ya vimos por encima el código de la lista de tareas antes de pararnos a destripar los botones, vamos a crear este archivo de forma limpia y ordenada utilizando la estructura del conmutador y la función tradicional que tanto te gustó.

1. Crea el archivo de la versión
Crea un archivo llamado `ListaTareas.js` dentro de tu carpeta versiones y pega este código básico estructurado:

```js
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
```
---

🛠️ Conectando el interruptor
Para poder verlo en tu móvil, ve a tu App.js principal en la raíz, cambia la importación para apuntar a esta nueva vista y actualiza la ruta del texto:

---
```js
// App.js (Raíz)
import React from 'react';
import MiVersionActiva from './versiones/ListaTareas'; // 👈 Cambiamos el archivo aquí

export default function App() {
  return (
    <MiVersionActiva nombreArchivo="versiones/ListaTareas.js" />
  );
}
```
---


Modifica los archivos, echa un vistazo a la pantalla de tu móvil y comprueba dos cosas:

Que la etiqueta de abajo ya no quede pisada por los botones del sistema gracias al nuevo margen y al SafeAreaView.

Prueba a escribir en el cajón de texto. Verás cómo el teclado nativo de tu Android se despliega automáticamente y te permite añadir elementos a la lista con el botón "+".

![alt text](<WhatsApp Image 2026-05-26 at 1.49.20 AM.jpeg>)

Ahora que lo tienes funcionando delante de los ojos, vamos a "destripar" a fondo el motor de este Nivel 2, enfocándonos en las tres grandes novedades de este código: cómo se gestiona el texto, el truco de la inmutabilidad de la lista y la potencia del componente FlatList.

## 1. El ciclo de vida del texto (TextInput)
En el desarrollo web tradicional, solemos esperar a que el usuario termine de escribir y le dé al botón para "ir a buscar" lo que metió en el cuadro de texto. En el mundo móvil, React Native sigue el ritmo del usuario letra a letra.

Miremos estas líneas de tu archivo:

---
```js
const [textoTarea, setTextoTarea] = useState('');

<TextInput
  ...
  value={textoTarea}
  onChangeText={setTextoTarea} 
/>
```
---

### onChangeText={setTextoTarea}:  
Cada vez que tu dedo roza una letra en el teclado de tu Android, este evento se dispara al milisegundo. Directamente toma la letra nueva y llama a setTextoTarea, actualizando el estado.

### value={textoTarea}:  
Esto crea lo que llamamos un Componente Controlado. El input no muestra lo que tú escribes por su cuenta; muestra lo que hay guardado en el estado.

## 💡 Por qué importa esto:  
Al estar conectado en tiempo real, cuando le das al botón verde + y la función ejecuta setTextoTarea('') (vacío), el cajón de texto se limpia mágicamente al instante en la pantalla, dejándolo listo para la siguiente tarea.

## 2. El misterio del "ID" y el Spread Operator
Cuando pulsas el botón verde, se ejecuta tu función tradicional agregarTarea(). Miremos qué pasa ahí dentro:

---
```js
function agregarTarea() {
  if (textoTarea.trim() === '') return; // 1

  setListaTareas([ // 2
    ...listaTareas,
    { id: Date.now().toString(), valor: textoTarea } // 3
  ]);

  setTextoTarea('');
}
```
---

### `1)` .trim() === '':  
Esta comprobación limpia los espacios en blanco por delante y por detrás. Evita que el usuario pulse el botón "+" sin escribir nada y te llene la pantalla de tarjetas vacías.

### `2)` ...listaTareas: 
El operador de tres puntos (Spread Operator) es vital en React. Le dice al sistema: "Saca todos los elementos que ya estaban en el saco de la lista actual y ponlos aquí dentro". React prohíbe modificar los estados directamente (hacer un listaTareas.push()), así que fabricamos un array completamente nuevo que contiene los elementos viejos más el nuevo.

### `3)` id: Date.now().toString(): 
Para gestionar listas, React Native necesita que cada fila tenga un "DNI" único. Date.now() devuelve el número exacto de milisegundos que han pasado desde 1970 hasta el instante preciso del clic. Es un truco rápido e infalible para generar IDs únicos sin repetir en proyectos locales.

## 3. El componente estrella: FlatList
Esta es la pieza de ingeniería más potente que has tocado hoy. En lugar de usar un bucle tradicional para pintar las cajas en la pantalla, le delegamos el control a FlatList:

---
```js
<FlatList
  data={listaTareas} // El saco de los datos
  keyExtractor={(item) => item.id} // El DNI de cada fila
  renderItem={function({ item }) { // El molde o plantilla
    return (
      <View style={styles.tareaItem}>
        <Text style={styles.tareaTexto}>{item.valor}</Text>
      </View>
    );
  }}
/>
```
---

### data: 
Le pasas el array del estado. Cada vez que el array cambie (añadas o quites algo), FlatList se enterará y se actualizará solo.

### keyExtractor: 
Le dice a la lista qué propiedad del objeto usar como identificador único (item.id). Esto le permite a Android saber con precisión milimétrica qué tarjeta se ha movido, añadido o eliminado, haciendo las animaciones fluidas.

### renderItem: 
Es la fábrica de tarjetas. FlatList recorre tu array elemento por elemento, extrae el objeto actual (que llamamos { item }) y lo pasa por el molde del return. El texto que escribiste ("Tarea 1", "Casa") se inyecta dinámicamente con {item.valor}.

## 🎯 Tu Reto del Nivel 2: Limpiar el tablero
Ya eres capaz de crear elementos dinámicamente. Ahora viene la segunda parte imprescindible de cualquier lista: poder eliminar elementos.

Aprovechando que te gustaron las funciones tradicionales, tu reto consiste en hacer que, cuando mantengas pulsada una tarea (Long Press), esta desaparezca de la lista.

Pistas para resolverlo:
En el renderItem, tendrás que cambiar el contenedor de la tarea (el `<View style={styles.tareaItem}>`) por un componente interactivo que acepte clics prolongados, como un `<TouchableOpacity>`.

Ese nuevo componente tiene una propiedad nativa llamada onLongPress (se dispara al mantener el dedo puesto encima).

Deberás crear una función tradicional arriba llamada function eliminarTarea(idParaBorrar) que use el método .filter() de JavaScript para limpiar el array, dejando solo las tareas cuyo ID no coincida con el pulsado.

¿Te ves con confianza para intentar conectar el cableado de este borrado o prefieres que lo vayamos guiando juntos paso a paso?