import { View, Text, StyleSheet, TouchableHighlight } from 'react-native';
import React from 'react';

export default function Boton({ texto, accion }) {
  return (
    <TouchableHighlight style={[styles.boton, texto === 'Clic' ? styles.boton1 : styles.boton2]} onPress={accion} underlayColor="#fff">
      <Text style={styles.textoBoton}>{texto}</Text>
    </TouchableHighlight>
  );
}

const styles = StyleSheet.create({
  boton: {
    borderColor: 'white',
    borderWidth: 2,
    height: 50,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boton1: {
    backgroundColor: '#2427C4',
  },
  boton2: {
    backgroundColor: '#097139',
  },
  textoBoton: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
});