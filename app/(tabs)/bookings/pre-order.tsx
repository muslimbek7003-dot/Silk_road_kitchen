import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBookingDraft } from '../../../contexts/BookingDraftContext';
import { colors } from '../../../constants/theme';

export default function PreOrderPlaceholderScreen() {
  const { selection } = useBookingDraft();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Back to booking</Text>
        </Pressable>
        <Text style={styles.eyebrow}>NEXT STEP</Text>
        <Text style={styles.title}>Choose dishes</Text>
        <Text style={styles.intro}>Your table selection is ready for pre-order.</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Table selection</Text>
          <Text style={styles.detail}>{selection?.date ?? 'No date'} · {selection?.time ?? 'No time'}</Text>
          <Text style={styles.detail}>{selection?.guests ?? 0} guests · Table {selection?.tableNumber ?? '—'}</Text>
        </View>
        <Text style={styles.note}>Dish selection and booking confirmation will be added in the next phase.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { paddingHorizontal: 24, paddingTop: 8 },
  backButton: { minHeight: 56, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { color: colors.green, fontSize: 18, fontWeight: '700' },
  eyebrow: { color: colors.gold, fontSize: 13, fontWeight: '800', letterSpacing: 1.8, marginTop: 14 },
  title: { color: colors.greenDeep, fontSize: 34, lineHeight: 40, fontWeight: '700', marginTop: 6 },
  intro: { color: colors.muted, fontSize: 18, lineHeight: 26, marginTop: 5 },
  card: { marginTop: 24, padding: 18, gap: 9, backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border },
  cardTitle: { color: colors.greenDeep, fontSize: 18, fontWeight: '700' },
  detail: { color: colors.ink, fontSize: 18 },
  note: { color: colors.muted, fontSize: 18, lineHeight: 26, marginTop: 18 },
});
