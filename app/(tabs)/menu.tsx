import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MenuScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
      <Text style={styles.title}>Menu</Text>
      <View style={styles.card}>
        <View style={styles.ornament} />
        <Text style={styles.message}>Our menu is coming soon.</Text>
        <Text style={styles.detail}>We’re getting our favourite Uzbek dishes ready for you.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FAF8F1',
    paddingHorizontal: 24,
    paddingTop: 30,
  },
  eyebrow: {
    color: '#B98A2D',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.8,
  },
  title: {
    color: '#103B2B',
    fontSize: 36,
    fontWeight: '700',
    marginTop: 8,
  },
  card: {
    marginTop: 26,
    minHeight: 200,
    padding: 22,
    borderRadius: 20,
    backgroundColor: '#FFFEFA',
    borderWidth: 1,
    borderColor: '#D9D8CC',
    justifyContent: 'center',
  },
  ornament: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#B98A2D',
    marginBottom: 18,
  },
  message: {
    color: '#174B38',
    fontSize: 22,
    fontWeight: '700',
  },
  detail: {
    color: '#58635B',
    fontSize: 18,
    lineHeight: 26,
    marginTop: 10,
  },
});
