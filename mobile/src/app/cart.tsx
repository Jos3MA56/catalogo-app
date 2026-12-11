import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Action, Cover, pesos, styles } from '@/components/papeleria';
import { useCart } from '@/context/cart-context';
import { totalCentavos } from '../carrito.cjs';

export default function CartScreen() {
  const router = useRouter();
  const { items, changeQuantity, removeFromCart } = useCart();
  const total = totalCentavos(items.map(item => ({ precioCentavos: item.precioCentavos, cantidad: item.quantity })));

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.row}>
          <Text style={styles.brand}>Abarrotes</Text>
          <Action label="← Catálogo" onPress={() => router.dismissTo('/')} />
        </View>
        <Text style={styles.heading}>Mi carrito</Text>

        {items.length === 0 && (
          <View style={styles.card}>
            <Text style={styles.title}>Tu carrito está vacío</Text>
            <Text style={styles.body}>Elige un producto del catálogo para agregarlo aquí.</Text>
          </View>
        )}

        {items.map(item => (
          <View key={item.id} style={styles.card}>
            <View style={styles.product}>
              <Cover sku={item.sku} imageUrl={item.imageUrl} />
              <View style={styles.details}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.body}>{pesos(item.precioCentavos)} por unidad</Text>
                <Text style={styles.title}>{pesos(item.precioCentavos * item.quantity)}</Text>
              </View>
            </View>
            <View style={styles.row}>
              <View style={styles.row}>
                <Action label="−" hint={`Restar un ${item.name}`} onPress={() => changeQuantity(item.id, -1)} />
                <Text style={styles.title}>{item.quantity}</Text>
                <Action label="+" hint={`Sumar un ${item.name}`} onPress={() => changeQuantity(item.id, 1)} />
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Quitar ${item.name} del carrito`}
                hitSlop={8}
                onPress={() => removeFromCart(item.id)}
              >
                <Text style={[styles.body, { textDecorationLine: 'underline' }]}>Quitar</Text>
              </Pressable>
            </View>
          </View>
        ))}

        <View style={styles.summary}>
          <Text style={[styles.title, styles.light]}>Total en pesos mexicanos</Text>
          <Text style={styles.amount}>{pesos(total)}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
