import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DishArtwork } from '../../../components/DishArtwork';
import { colors } from '../../../constants/theme';
import { menuItems, formatPriceUZS, type MenuCategory, type MenuItem } from '../../../data/menuItems';

const categories: MenuCategory[] = ['Mains', 'Salads'];

export default function MenuScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text style={styles.title}>Menu</Text>
        <Text style={styles.intro}>Made for sharing, served with care.</Text>

        {categories.map((category) => (
          <MenuSection key={category} category={category} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuSection({ category }: { category: MenuCategory }) {
  const items = menuItems.filter((item) => item.category === category);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>{category.toUpperCase()}</Text>
        <View style={styles.sectionRule} />
      </View>
      <View style={styles.items}>
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </View>
    </View>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${formatPriceUZS(item.priceUZS)}, view dish details`}
      onPress={() =>
        router.push({ pathname: '/menu/[id]', params: { id: item.id } })
      }
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <DishArtwork label={item.name} photo={item.photo} />
      <View style={styles.cardCopy}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.price}>{formatPriceUZS(item.priceUZS)}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 26,
    paddingBottom: 28,
  },
  eyebrow: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.8,
  },
  title: {
    color: colors.greenDeep,
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '700',
    marginTop: 7,
  },
  intro: {
    color: colors.muted,
    fontSize: 18,
    lineHeight: 26,
    marginTop: 5,
  },
  section: {
    marginTop: 28,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.green,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  sectionRule: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  items: {
    gap: 10,
  },
  card: {
    minHeight: 96,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 9,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  cardPressed: {
    opacity: 0.8,
  },
  cardCopy: {
    flex: 1,
    gap: 5,
  },
  itemName: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  price: {
    color: colors.muted,
    fontSize: 18,
  },
  chevron: {
    color: colors.green,
    fontSize: 28,
    paddingHorizontal: 7,
  },
});
