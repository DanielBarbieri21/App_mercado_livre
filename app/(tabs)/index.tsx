import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const colors = { ink: '#242424', muted: '#737373', yellow: '#FFE600', blue: '#3483FA', surface: '#FFFFFF', canvas: '#F5F5F5' };

const products = [
  { id: '1', name: 'Tênis New Balance 574', price: 'R$ 499,90', installment: '12x R$ 41,66 sem juros', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
  { id: '2', name: 'Fone Bluetooth Noise Cancelling', price: 'R$ 189,90', installment: '10x R$ 18,99 sem juros', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' },
  { id: '3', name: 'Smartwatch esportivo AMOLED', price: 'R$ 259,90', installment: '8x R$ 32,49 sem juros', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },
];

const categories = [
  { label: 'Eletrônicos', icon: 'devices' as const }, { label: 'Moda', icon: 'checkroom' as const },
  { label: 'Casa', icon: 'weekend' as const }, { label: 'Games', icon: 'sports-esports' as const },
  { label: 'Ofertas', icon: 'local-offer' as const },
];

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const [favorite, setFavorite] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View><Text style={styles.brand}>mercado<Text style={styles.brandAccent}> livre</Text></Text><Text style={styles.tagline}>Tudo que você procura</Text></View>
          <Pressable onPress={() => Alert.alert('Seu carrinho', `${cartCount} item(ns) no carrinho`)} style={styles.cartButton} accessibilityLabel="Abrir carrinho">
            <MaterialIcons name="shopping-cart" size={25} color={colors.ink} />{cartCount > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{cartCount}</Text></View>}
          </Pressable>
        </View>
        <View style={styles.searchBox}><MaterialIcons name="search" size={23} color={colors.muted} /><TextInput value={query} onChangeText={setQuery} placeholder="Buscar produtos, marcas e muito mais" placeholderTextColor={colors.muted} style={styles.searchInput} returnKeyType="search" /></View>
        <Pressable style={styles.location} onPress={() => Alert.alert('Entrega', 'Informe seu CEP para ver as opções de entrega')}><MaterialIcons name="location-on" size={18} color={colors.ink} /><Text style={styles.locationText}>Enviar para São Paulo, SP</Text><MaterialIcons name="chevron-right" size={18} color={colors.muted} /></Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.hero}><View style={styles.heroCopy}><Text style={styles.heroEyebrow}>OFERTAS DO DIA</Text><Text style={styles.heroTitle}>Tecnologia que cabe no seu bolso.</Text><Text style={styles.heroText}>Até 40% OFF em produtos selecionados</Text><Pressable style={styles.heroButton} onPress={() => Alert.alert('Ofertas', 'Confira os produtos selecionados abaixo')}><Text style={styles.heroButtonText}>Ver ofertas</Text><MaterialIcons name="arrow-forward" size={18} color={colors.ink} /></Pressable></View><MaterialIcons name="local-mall" size={92} color="rgba(36,36,36,0.15)" style={styles.heroIcon} /></View>

        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Categorias</Text><Pressable><Text style={styles.seeAll}>Ver todas</Text></Pressable></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>{categories.map((category) => <Pressable key={category.label} style={styles.category} onPress={() => setQuery(category.label)}><View style={styles.categoryIcon}><MaterialIcons name={category.icon} size={25} color={colors.ink} /></View><Text style={styles.categoryLabel}>{category.label}</Text></Pressable>)}</ScrollView>

        <View style={styles.sectionHeader}><View><Text style={styles.sectionTitle}>Ofertas para você</Text><Text style={styles.sectionSub}>Seleção especial com frete rápido</Text></View><Pressable><Text style={styles.seeAll}>Ver mais</Text></Pressable></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productRow}>{products.filter((product) => !query || product.name.toLowerCase().includes(query.toLowerCase())).map((product) => <View key={product.id} style={styles.card}><Pressable onPress={() => setFavorite(favorite === product.id ? null : product.id)} style={styles.favorite} accessibilityLabel="Favoritar produto"><MaterialIcons name={favorite === product.id ? 'favorite' : 'favorite-border'} size={21} color={favorite === product.id ? '#E53935' : colors.muted} /></Pressable><Image source={{ uri: product.image }} style={styles.productImage} contentFit="cover" transition={200} /><Text style={styles.productName} numberOfLines={2}>{product.name}</Text><Text style={styles.productPrice}>{product.price}</Text><Text style={styles.installment}>{product.installment}</Text><View style={styles.shipping}><MaterialIcons name="local-shipping" size={15} color="#00A650" /><Text style={styles.shippingText}>Frete grátis</Text></View><Pressable style={styles.addButton} onPress={() => setCartCount(cartCount + 1)}><Text style={styles.addButtonText}>Adicionar</Text></Pressable></View>)}</ScrollView>

        <View style={styles.trust}><MaterialIcons name="verified-user" size={25} color={colors.blue} /><View style={styles.trustCopy}><Text style={styles.trustTitle}>Compre com tranquilidade</Text><Text style={styles.trustText}>Compra protegida e devolução grátis em milhares de produtos.</Text></View><MaterialIcons name="chevron-right" size={22} color={colors.muted} /></View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.canvas }, header: { backgroundColor: colors.yellow, paddingTop: 56, paddingHorizontal: 18, paddingBottom: 12 }, headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, brand: { color: colors.ink, fontSize: 24, fontWeight: '800', letterSpacing: -1 }, brandAccent: { fontWeight: '400' }, tagline: { color: colors.ink, fontSize: 11, opacity: 0.7, marginTop: -2 }, cartButton: { padding: 8, position: 'relative' }, badge: { position: 'absolute', right: 0, top: 0, backgroundColor: '#E53935', borderRadius: 9, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center' }, badgeText: { color: 'white', fontSize: 11, fontWeight: '700' }, searchBox: { backgroundColor: colors.surface, borderRadius: 8, height: 46, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginTop: 16, elevation: 2 }, searchInput: { flex: 1, marginLeft: 9, fontSize: 14, color: colors.ink }, location: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 5 }, locationText: { flex: 1, fontSize: 12, color: colors.ink }, content: { padding: 16, paddingBottom: 32 }, hero: { backgroundColor: colors.ink, borderRadius: 14, padding: 20, minHeight: 180, overflow: 'hidden', flexDirection: 'row' }, heroCopy: { flex: 1, zIndex: 1 }, heroEyebrow: { color: colors.yellow, fontSize: 11, fontWeight: '800', letterSpacing: 1 }, heroTitle: { color: 'white', fontSize: 25, lineHeight: 29, fontWeight: '800', marginTop: 8, maxWidth: 240 }, heroText: { color: '#D0D0D0', fontSize: 13, marginTop: 7 }, heroButton: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6, backgroundColor: colors.yellow, borderRadius: 7, paddingHorizontal: 13, paddingVertical: 9, marginTop: 16 }, heroButtonText: { color: colors.ink, fontWeight: '700', fontSize: 13 }, heroIcon: { position: 'absolute', right: -3, bottom: 14, transform: [{ rotate: '-15deg' }] }, sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 25, marginBottom: 12 }, sectionTitle: { color: colors.ink, fontSize: 19, fontWeight: '800' }, sectionSub: { color: colors.muted, fontSize: 12, marginTop: 3 }, seeAll: { color: colors.blue, fontSize: 13, fontWeight: '600' }, categoryRow: { gap: 12 }, category: { alignItems: 'center', width: 66 }, categoryIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 7 }, categoryLabel: { color: colors.ink, fontSize: 11, textAlign: 'center' }, productRow: { gap: 12 }, card: { width: 178, backgroundColor: colors.surface, borderRadius: 10, padding: 11, position: 'relative' }, favorite: { position: 'absolute', right: 9, top: 9, zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', padding: 4, borderRadius: 16 }, productImage: { width: '100%', height: 135, borderRadius: 7, backgroundColor: '#EEEEEE' }, productName: { color: colors.ink, fontSize: 13, lineHeight: 18, marginTop: 10, minHeight: 36 }, productPrice: { color: colors.ink, fontSize: 20, fontWeight: '800', marginTop: 7 }, installment: { color: '#00A650', fontSize: 11, marginTop: 3 }, shipping: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 }, shippingText: { color: '#00A650', fontSize: 11, fontWeight: '600' }, addButton: { backgroundColor: '#E8F0FE', borderRadius: 6, paddingVertical: 8, alignItems: 'center', marginTop: 11 }, addButtonText: { color: colors.blue, fontWeight: '700', fontSize: 12 }, trust: { backgroundColor: colors.surface, borderRadius: 10, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 11, marginTop: 24 }, trustCopy: { flex: 1 }, trustTitle: { color: colors.ink, fontSize: 14, fontWeight: '700' }, trustText: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 3 } });
