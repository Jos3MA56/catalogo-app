import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Action, Cover, pesos, styles } from '@/components/papeleria';
import { useCart, type Product } from '@/context/cart-context';
import { cargarProductos } from '@/lib/catalogo';

type EstadoCatalogo =
  | { tipo: 'cargando' }
  | { tipo: 'listo'; productos: Product[] }
  | { tipo: 'error'; mensaje: string };

export default function HomeScreen() {
  const router = useRouter();
  const { items, addToCart } = useCart();
  const [estado, setEstado] = useState<EstadoCatalogo>({ tipo: 'cargando' });
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      try {
        const productos = await cargarProductos(controller.signal);
        if (!controller.signal.aborted) {
          setEstado({ tipo: 'listo', productos });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          const mensaje = error instanceof Error ? error.message : 'No se pudo cargar el catálogo.';
          setEstado({ tipo: 'error', mensaje });
        }
      }
    }

    void cargar();
    return () => controller.abort();
  }, [intento]);

  const units = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.row}>
          <Text style={styles.brand}>Abarrotes</Text>
          <Action label={`Carrito (${units})`} onPress={() => router.push('/cart')} />
        </View>

        <Text style={styles.heading}>Catálogo de productos</Text>

        {estado.tipo === 'cargando' && <ActivityIndicator accessibilityLabel="Cargando catálogo" />}
        {estado.tipo === 'error' && (
          <View style={styles.card}>
            <Text style={styles.body}>{estado.mensaje}</Text>
            <Action label="Reintentar" onPress={() => {
              setEstado({ tipo: 'cargando' });
              setIntento(value => value + 1);
            }} />
          </View>
        )}
        {estado.tipo === 'listo' && estado.productos.length === 0 && (
          <Text style={styles.body}>Todavía no hay productos disponibles.</Text>
        )}

        {estado.tipo === 'listo' && estado.productos.map(product => (
          <View key={product.id} style={styles.card}>
            <View style={styles.product}>
              <Cover sku={product.sku} imageUrl={product.imageUrl} />
              <View style={styles.details}>
                <Text style={styles.title}>{product.name}</Text>
                {product.description && <Text style={styles.body}>{product.description}</Text>}
              </View>
            </View>
            <View style={styles.row}>
              <Text style={styles.title}>{pesos(product.precioCentavos)}</Text>
              <Action
                label="+ Agregar"
                hint={`Agregar ${product.name} al carrito`}
                onPress={() => addToCart(product)}
              />
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
