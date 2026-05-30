import React from "react";
import {
    View,              // Contiene todo lo renderizable
    Text,              // Para renderizar todos los textos
    StyleSheet,        // Para poder crear estilos
    TextInput,         // Entrada de texto
    TouchableOpacity,  // Boton
    Dimensions         // Para dimensionar la pantalla
} from 'react-native';


export default function App() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mis Tareas por hacer</Text>
            <View style={styles.inputContainer}>
                <TextInput style={styles.textInput} />
                <TouchableOpacity style={styles.addButtom} >
                    <Text style={styles.whiteText}  >Agregar</Text>
                </TouchableOpacity>
            </View>

        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
        flex: 1,                // Es igual que poner height:'100%', y width:'100%',
        alignItems: 'flex-start',     // Alineacion horizontal
        justifyContent: 'flex-start', // Alineacion vertical
        backgroundColor: 'yellow',
        padding: '12'
    },
    title: {
        fontSize: 30,
        color: '#6f6f6f',
    },
    text: { // texto normal
        fontSize: 16,
        color: '#6f6f6f',
    },
    whiteText: { // texto normal
        fontSize: 16,
        color: '#ffffff',
    },
    // Contenedor del Input
    inputContainer: {
        width: '100%',  // Le agregue esto para que tome toda la linea 
        flexDirection: 'row',
        marginTop: 20,
        // Sin width:'100% ' no toma el space-between
        justifyContent: 'space-between',
    },
    // El propio textInput 

    textInput: {
        borderColor: '#6f6f6f',  // Color del borde
        borderWidth: 1,  // Borde de 1
        // Dimesionar el textImput al 70% de la pantalla.
        width: Dimensions.get('screen').width * 0.60,
        paddingLeft: '15',  // Separa el texto interno del borde del TextInput
        borderRadius: 10,
    },
    // Estilo del boton Agregar que es un Touchable
    addButtom: {
        backgroundColor: '#5897fb',
        justifyContent: 'center',
        alignItems: 'center',
        width: Dimensions.get('screen').width * 0.25,
        borderRadius: 10,
    },


});
