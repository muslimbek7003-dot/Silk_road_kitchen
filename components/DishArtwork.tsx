import { Image, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';

import { colors } from '../constants/theme';

type DishArtworkProps = {
  label: string;
  photo?: ImageSourcePropType;
  large?: boolean;
};

export function DishArtwork({ label, photo, large = false }: DishArtworkProps) {
  const frameStyle = large ? styles.largeFrame : styles.cardFrame;

  return (
    <View style={frameStyle} accessible accessibilityLabel={`${label} photo placeholder`}>
      {photo ? (
        <Image source={photo} style={styles.image} resizeMode="cover" />
      ) : (
        <>
          <View style={styles.inset} />
          <View style={styles.diagonalOne} />
          <View style={styles.diagonalTwo} />
          <View style={styles.photoLabel}>
            <Text style={styles.photoLabelText}>PHOTO</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cardFrame: {
    width: 78,
    height: 78,
    borderRadius: 14,
    backgroundColor: colors.art,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  largeFrame: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    backgroundColor: colors.art,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  inset: {
    ...StyleSheet.absoluteFill,
    margin: 8,
    borderWidth: 1,
    borderColor: '#D1CEBF',
    borderRadius: 9,
  },
  diagonalOne: {
    position: 'absolute',
    width: '130%',
    height: 1,
    backgroundColor: colors.artLine,
    transform: [{ rotate: '38deg' }],
  },
  diagonalTwo: {
    position: 'absolute',
    width: '130%',
    height: 1,
    backgroundColor: colors.artLine,
    transform: [{ rotate: '-38deg' }],
  },
  photoLabel: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.border,
  },
  photoLabelText: {
    color: colors.green,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
