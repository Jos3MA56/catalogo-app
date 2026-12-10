import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { totalCentavos } from './src/carrito.cjs';

const mxn = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

function Boton({ children, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.boton}>
      <Text style={styles.botonTexto}>{children}</Text>
    </Pressable>
  );
}

function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState({});
  const [estado, setEstado] = useState('cargando');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();
    async function cargar() {
      setEstado('cargando');
      try {
        const apiUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '');
        if (!apiUrl) throw new Error('Falta EXPO_PUBLIC_API_URL');
        const respuesta = await fetch(apiUrl + '/api/productos', { signal: controlador.signal });
        if (!respuesta.ok) throw new Error('Error al consultar el catálogo');
        const datos = await respuesta.json();
        if (!controlador.signal.aborted) {
          setProductos(datos);
          setEstado('listo');
        }
      } catch {
        if (!controlador.signal.aborted) setEstado('error');
      }
    }
    cargar();
    return () => controlador.abort();
  }, [intento]);

  function cambiarCantidad(producto, cambio) {
    setCarrito((actual) => {
      const cantidad = (actual[producto.id]?.cantidad || 0) + cambio;
      const siguiente = { ...actual };
      if (cantidad <= 0) delete siguiente[producto.id];
      else siguiente[producto.id] = { ...producto, cantidad };
      return siguiente;
    });
  }

  const items = Object.values(carrito);
  return (
    <SafeAreaView style={styles.pantalla}>
      <ScrollView contentContainerStyle={styles.contenido}>
        <Text accessibilityRole="header" style={styles.titulo}>Catálogo</Text>
        {estado === 'cargando' && <ActivityIndicator accessibilityLabel="Cargando catálogo" />}
        {estado === 'error' && (
          <View style={styles.tarjeta}>
            <Text>No se pudo cargar el catálogo.</Text>
            <Boton onPress={() => setIntento((valor) => valor + 1)}>Reintentar</Boton>
          </View>
        )}
        {estado === 'listo' && productos.length === 0 && <Text>El catálogo está vacío.</Text>}
        {productos.map((producto) => (
          <View key={producto.id} style={styles.tarjeta}>
            <Text style={styles.nombre}>{producto.nombre}</Text>
            <Text>{producto.categoria} · {mxn.format(producto.precioCentavos / 100)}</Text>
            <Boton onPress={() => cambiarCantidad(producto, 1)}>Agregar al carrito</Boton>
          </View>
        ))}
        <Text accessibilityRole="header" style={styles.titulo}>Carrito</Text>
        {items.length === 0 && <Text>Tu carrito está vacío.</Text>}
        {items.map((item) => (
          <View key={item.id} style={styles.tarjeta}>
            <Text style={styles.nombre}>{item.nombre} × {item.cantidad}</Text>
            <Text>Subtotal {mxn.format((item.precioCentavos * item.cantidad) / 100)}</Text>
            <Boton onPress={() => cambiarCantidad(item, -1)}>Quitar una unidad</Boton>
          </View>
        ))}
        <Text style={styles.nombre}>Total {mxn.format(totalCentavos(items) / 100)}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return <SafeAreaProvider><Catalogo /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#f3f5fa' },
  contenido: { padding: 20, gap: 14 },
  titulo: { fontSize: 28, fontWeight: '700', color: '#142035' },
  tarjeta: { backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 8 },
  nombre: { fontSize: 18, fontWeight: '600', color: '#142035' },
  boton: { backgroundColor: '#17449a', alignSelf: 'flex-start', padding: 12, borderRadius: 8 },
  botonTexto: { color: '#fff', fontWeight: '600' },
});
