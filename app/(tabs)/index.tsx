import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const palette = {
  paper: '#FAF8F1',
  white: '#FFFEFA',
  green: '#174B38',
  greenDeep: '#103B2B',
  gold: '#B98A2D',
  ink: '#1E2B23',
  muted: '#58635B',
  border: '#D9D8CC',
  art: '#EAE8DD',
  artLine: '#C7C4B4',
};

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.inner}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}>
              <Text style={styles.brandInitials}>SR</Text>
            </View>
            <View>
              <Text style={styles.brandName}>SILK ROAD KITCHEN</Text>
              <Text style={styles.brandLocation}>TASHKENT · UZBEKISTAN</Text>
            </View>
          </View>

          <View style={styles.intro}>
            <Text style={styles.eyebrow}>A PLACE AT OUR TABLE</Text>
            <Text style={styles.title}>Silk Road{ '\n' }Kitchen</Text>
            <Text style={styles.description}>
              Uzbek favourites, made slowly and shared generously.
            </Text>
          </View>

          <View
            style={styles.photoPlaceholder}
            accessible
            accessibilityLabel="Decorative placeholder for a restaurant photo"
          >
            <View style={styles.photoInset} />
            <View style={styles.diagonalOne} />
            <View style={styles.diagonalTwo} />
            <View style={styles.photoCaption}>
              <Text style={styles.photoCaptionText}>OUR DINING ROOM</Text>
            </View>
            <View style={styles.photoCornerTop} />
            <View style={styles.photoCornerBottom} />
          </View>

          <View style={styles.hoursCard}>
            <View style={styles.hoursDot} />
            <View>
              <Text style={styles.hoursLabel}>OPEN DAILY</Text>
              <Text style={styles.hoursValue}>11:00 – 23:00</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Book a table"
              onPress={() => router.push('/bookings/book')}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
            >
              <Text style={styles.primaryButtonText}>Book a table</Text>
              <Text style={styles.buttonArrow}>→</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="View menu"
              onPress={() => router.navigate('/menu')}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
            >
              <Text style={styles.secondaryButtonText}>View menu</Text>
            </Pressable>
          </View>

          <Text style={styles.footer}>GOOD FOOD · GOOD COMPANY · EVERY DAY</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    minWidth: 0,
    backgroundColor: palette.paper,
  },
  content: {
    flexGrow: 1,
  },
  inner: {
    width: '88%',
    alignSelf: 'center',
    paddingTop: 14,
    paddingBottom: 28,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandMark: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.green,
    borderWidth: 2,
    borderColor: palette.gold,
  },
  brandInitials: {
    color: palette.white,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 1,
  },
  brandName: {
    color: palette.greenDeep,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  brandLocation: {
    color: palette.muted,
    fontSize: 12,
    letterSpacing: 1.4,
    marginTop: 3,
  },
  intro: {
    marginTop: 28,
  },
  eyebrow: {
    color: palette.gold,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 9,
  },
  title: {
    color: palette.greenDeep,
    fontSize: 40,
    lineHeight: 44,
    fontWeight: '700',
    letterSpacing: -1.5,
  },
  description: {
    color: palette.muted,
    fontSize: 18,
    lineHeight: 26,
    marginTop: 10,
    maxWidth: 340,
  },
  photoPlaceholder: {
    height: 205,
    marginTop: 21,
    borderRadius: 22,
    backgroundColor: palette.art,
    borderWidth: 1,
    borderColor: palette.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoInset: {
    ...StyleSheet.absoluteFill,
    margin: 12,
    borderWidth: 1,
    borderColor: '#D1CEBF',
    borderRadius: 13,
  },
  diagonalOne: {
    position: 'absolute',
    width: '130%',
    height: 1,
    backgroundColor: palette.artLine,
    transform: [{ rotate: '28deg' }],
  },
  diagonalTwo: {
    position: 'absolute',
    width: '130%',
    height: 1,
    backgroundColor: palette.artLine,
    transform: [{ rotate: '-28deg' }],
  },
  photoCaption: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: palette.paper,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: palette.border,
  },
  photoCaptionText: {
    color: palette.green,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  photoCornerTop: {
    position: 'absolute',
    top: 23,
    right: 23,
    width: 13,
    height: 13,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: palette.gold,
  },
  photoCornerBottom: {
    position: 'absolute',
    bottom: 23,
    left: 23,
    width: 13,
    height: 13,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: palette.gold,
  },
  hoursCard: {
    minHeight: 66,
    marginTop: 17,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: palette.white,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 16,
  },
  hoursDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: palette.gold,
  },
  hoursLabel: {
    color: palette.muted,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  hoursValue: {
    color: palette.ink,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 3,
  },
  actions: {
    gap: 11,
    marginTop: 17,
  },
  primaryButton: {
    minHeight: 62,
    borderRadius: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: palette.green,
  },
  primaryButtonText: {
    color: palette.white,
    fontSize: 20,
    fontWeight: '700',
  },
  buttonArrow: {
    color: palette.white,
    fontSize: 24,
    fontWeight: '600',
  },
  secondaryButton: {
    minHeight: 62,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.white,
    borderWidth: 1.5,
    borderColor: palette.green,
  },
  secondaryButtonText: {
    color: palette.greenDeep,
    fontSize: 20,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.82,
  },
  footer: {
    flexShrink: 1,
    color: palette.muted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    textAlign: 'center',
    marginTop: 20,
  },
});

