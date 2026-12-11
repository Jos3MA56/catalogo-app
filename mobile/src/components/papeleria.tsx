import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const covers = {
  'PAP-COB': { paper: '#BBD5FD', ink: '#193D88', mark: 'Aa', label: 'RAYA' },
  'PAP-COR': { paper: '#FBC8AF', ink: '#823A26', mark: '✳', label: 'LISO' },
  'PAP-OLI': { paper: '#D5DE9A', ink: '#465323', mark: '01', label: 'PUNTO' },
};

export function pesos(centavos: number) {
  return `$${(centavos / 100).toFixed(2)}`;
}

export function Cover({ sku, imageUrl }: { sku: string; imageUrl: string | null }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const cover = covers[sku as keyof typeof covers] ?? covers['PAP-COB'];

  if (imageUrl && failedUrl !== imageUrl) {
    return (
      <Image
        accessible={false}
        source={{ uri: imageUrl }}
        contentFit="cover"
        onError={() => setFailedUrl(imageUrl)}
        style={styles.art}
      />
    );
  }

  return (
    <View accessible={false} style={[styles.art, { backgroundColor: cover.paper }]}>
      <View style={[styles.book, { borderColor: cover.ink }]}>
        <View style={[styles.spine, { backgroundColor: cover.ink }]} />
        <Text style={[styles.mark, { color: cover.ink }]}>{cover.mark}</Text>
        <Text style={[styles.imprint, { color: cover.ink }]}>{cover.label}</Text>
      </View>
    </View>
  );
}

export function Action({ label, onPress, hint }: {
  label: string;
  onPress: () => void;
  hint?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={hint ?? label}
      onPress={onPress}
      style={({ pressed }) => [styles.action, pressed && { opacity: 0.72 }]}
    >
      <Text style={styles.actionText}>{label}</Text>
    </Pressable>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FAF8F1' },
  page: { padding: 20, gap: 16, width: '100%', maxWidth: 680, alignSelf: 'center', paddingBottom: 36 },
  heading: { fontSize: 38, lineHeight: 44, fontWeight: '900', letterSpacing: -1.6, color: '#202C43' },
  brand: { fontWeight: '800', fontSize: 16, color: '#243D80', letterSpacing: 1 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  card: { padding: 14, backgroundColor: '#FFFFFF', borderColor: '#DCDCD6', borderWidth: 1, borderRadius: 16, gap: 14 },
  product: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  details: { flex: 1, gap: 5 },
  title: { fontSize: 20, fontWeight: '800', color: '#202C43' },
  body: { color: '#505B69', fontSize: 15, lineHeight: 21 },
  art: { width: 82, height: 92, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  book: { width: 46, height: 64, borderWidth: 1.5, borderRadius: 3, alignItems: 'center', justifyContent: 'center', paddingLeft: 5, transform: [{ rotate: '-9deg' }] },
  spine: { position: 'absolute', left: 4, top: 0, bottom: 0, width: 2 },
  mark: { fontFamily: 'serif', fontSize: 26, fontWeight: 'bold' },
  imprint: { fontSize: 7, fontWeight: 'bold', letterSpacing: 1 },
  action: { minHeight: 44, paddingHorizontal: 16, paddingVertical: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#24469C', borderRadius: 12 },
  actionText: { fontWeight: '700', fontSize: 15, color: 'white' },
  summary: { backgroundColor: '#202F50', borderRadius: 18, padding: 20, gap: 8 },
  light: { color: '#FFFFFF' },
  amount: { color: '#E3EFAC', fontSize: 32, fontWeight: '800' },
});
