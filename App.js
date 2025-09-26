import React, { useState } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import Contador from './Componentes/Contador';
import Boton from './Componentes/Boton';

export default function App() {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    setCount(count + 1);
  };

  const reiniciar = () => {
    setCount(0);
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.contenedorLogo}>
        <Image style={styles.imagen} source={require('./Imagenes/logo.png')} />
      </View>
      <View style={styles.contenedorContador}>
        <Contador count={count} />
        <Boton texto={'Clic'} accion={incrementar} />
        <Boton texto={'Reiniciar'} accion={reiniciar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#030033',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contenedorLogo: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imagen: {
    width: 350,
    height: 40,
  },
  contenedorContador: {
    flex: 3,
  },
});