import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBookingDraft } from '../../../contexts/BookingDraftContext';
import { findFreeTable, formatBookingDate, toBookingDateKey } from '../../../data/tables';
import { colors } from '../../../constants/theme';

const times = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
const suggestedTimes = ['18:00', '20:00'];

function makeDateOptions() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    return date;
  });
}

export default function BookTableScreen() {
  const dates = useMemo(makeDateOptions, []);
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedTime, setSelectedTime] = useState('19:00');
  const [guests, setGuests] = useState(4);
  const [checked, setChecked] = useState(false);
  const [availableTable, setAvailableTable] = useState<ReturnType<typeof findFreeTable>>();
  const { setSelection } = useBookingDraft();

  function checkAvailability(time = selectedTime) {
    setSelectedTime(time);
    const table = findFreeTable(selectedDate, time, guests);
    setAvailableTable(table);
    setChecked(true);
  }

  function changeDate(date: Date) {
    setSelectedDate(date);
    setChecked(false);
    setAvailableTable(undefined);
  }

  function changeGuests(amount: number) {
    setGuests((current) => Math.max(1, Math.min(12, current + amount)));
    setChecked(false);
    setAvailableTable(undefined);
  }

  function continueToPreOrder() {
    if (!availableTable) return;
    setSelection({
      date: toBookingDateKey(selectedDate),
      time: selectedTime,
      guests,
      tableNumber: availableTable.number,
    });
    router.push('/bookings/pre-order');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Back</Text>
        </Pressable>
        <Text style={styles.eyebrow}>YOUR VISIT</Text>
        <Text style={styles.title}>Book a table</Text>
        <Text style={styles.intro}>Choose a day, time, and party size.</Text>

        <Text style={styles.sectionTitle}>DATE</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateList}>
          {dates.map((date) => {
            const active = toBookingDateKey(date) === toBookingDateKey(selectedDate);
            return (
              <Pressable
                key={toBookingDateKey(date)}
                accessibilityRole="button"
                accessibilityLabel={formatBookingDate(date)}
                accessibilityState={{ selected: active }}
                onPress={() => changeDate(date)}
                style={[styles.dateCard, active && styles.dateCardActive]}
              >
                <Text style={[styles.dateWeekday, active && styles.activeLabel]}>
                  {date.toLocaleDateString(undefined, { weekday: 'short' })}
                </Text>
                <Text style={[styles.dateNumber, active && styles.activeLabel]}>
                  {date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>TIME</Text>
        <View style={styles.timeGrid}>
          {times.map((time) => {
            const active = selectedTime === time;
            return (
              <Pressable
                key={time}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => {
                  setSelectedTime(time);
                  setChecked(false);
                  setAvailableTable(undefined);
                }}
                style={[styles.timeButton, active && styles.timeButtonActive]}
              >
                <Text style={[styles.timeText, active && styles.activeLabel]}>{time}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.guestRow}>
          <View>
            <Text style={styles.sectionTitle}>GUESTS</Text>
            <Text style={styles.guestHint}>1 to 12 people</Text>
          </View>
          <View style={styles.stepper}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Decrease guests"
              accessibilityState={{ disabled: guests === 1 }}
              disabled={guests === 1}
              onPress={() => changeGuests(-1)}
              style={[styles.stepButton, guests === 1 && styles.stepButtonDisabled]}
            >
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text accessibilityLiveRegion="polite" style={styles.guestCount}>{guests}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Increase guests"
              accessibilityState={{ disabled: guests === 12 }}
              disabled={guests === 12}
              onPress={() => changeGuests(1)}
              style={[styles.stepButton, guests === 12 && styles.stepButtonDisabled]}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => checkAvailability()}
          style={({ pressed }) => [styles.checkButton, pressed && styles.pressed]}
        >
          <Text style={styles.checkButtonText}>Check free table</Text>
        </Pressable>

        {checked && availableTable ? (
          <View accessibilityLiveRegion="polite" style={styles.availableCard}>
            <Text style={styles.availableTitle}>✓  Table free at {selectedTime}</Text>
            <Text style={styles.availableDetail}>
              {formatBookingDate(selectedDate)} · {guests} guests · Table {availableTable.number}
            </Text>
          </View>
        ) : null}

        {checked && !availableTable ? (
          <View accessibilityLiveRegion="polite" style={styles.unavailableCard}>
            <Text style={styles.unavailableTitle}>No table at {selectedTime}</Text>
            <Text style={styles.unavailableDetail}>Try one of these nearby times:</Text>
            <View style={styles.suggestions}>
              {suggestedTimes.filter((time) => time !== selectedTime).map((time) => (
                <Pressable key={time} onPress={() => checkAvailability(time)} style={styles.suggestionButton}>
                  <Text style={styles.suggestionText}>{time}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}

        {availableTable ? (
          <Pressable
            accessibilityRole="button"
            onPress={continueToPreOrder}
            style={({ pressed }) => [styles.nextButton, pressed && styles.pressed]}
          >
            <Text style={styles.nextButtonText}>Next: choose dishes</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 32 },
  backButton: { minHeight: 56, justifyContent: 'center', alignSelf: 'flex-start', paddingRight: 18 },
  backText: { color: colors.green, fontSize: 18, fontWeight: '700' },
  eyebrow: { color: colors.gold, fontSize: 13, fontWeight: '800', letterSpacing: 1.8, marginTop: 8 },
  title: { color: colors.greenDeep, fontSize: 34, lineHeight: 40, fontWeight: '700', marginTop: 6 },
  intro: { color: colors.muted, fontSize: 18, lineHeight: 26, marginTop: 4 },
  sectionTitle: { color: colors.green, fontSize: 14, fontWeight: '800', letterSpacing: 1.4, marginBottom: 9 },
  dateList: { gap: 9, paddingBottom: 3 },
  dateCard: { width: 108, minHeight: 68, alignItems: 'center', justifyContent: 'center', gap: 4, borderRadius: 14, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  dateCardActive: { backgroundColor: colors.green, borderColor: colors.green },
  dateWeekday: { color: colors.muted, fontSize: 18, fontWeight: '700' },
  dateNumber: { color: colors.ink, fontSize: 18 },
  activeLabel: { color: colors.surface },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 9, marginBottom: 22 },
  timeButton: { width: '31%', minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 28, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
  timeButtonActive: { backgroundColor: colors.green, borderColor: colors.green },
  timeText: { color: colors.ink, fontSize: 18, fontWeight: '600' },
  guestRow: { minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  guestHint: { color: colors.muted, fontSize: 18 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  stepButton: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.green },
  stepButtonDisabled: { backgroundColor: '#F0EFE9', borderColor: colors.border },
  stepText: { color: colors.green, fontSize: 27, fontWeight: '600' },
  guestCount: { minWidth: 25, color: colors.ink, fontSize: 22, fontWeight: '700', textAlign: 'center' },
  checkButton: { minHeight: 62, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.green },
  checkButtonText: { color: colors.greenDeep, fontSize: 19, fontWeight: '700' },
  availableCard: { marginTop: 14, padding: 15, borderRadius: 14, backgroundColor: '#E8F1E9', borderWidth: 1, borderColor: '#B9D0BC' },
  availableTitle: { color: colors.greenDeep, fontSize: 18, fontWeight: '700' },
  availableDetail: { color: colors.ink, fontSize: 18, marginTop: 6 },
  unavailableCard: { marginTop: 14, padding: 15, borderRadius: 14, backgroundColor: '#FFF0E9', borderWidth: 1, borderColor: '#E6B7A5' },
  unavailableTitle: { color: '#8B321E', fontSize: 18, fontWeight: '700' },
  unavailableDetail: { color: colors.ink, fontSize: 18, marginTop: 5 },
  suggestions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  suggestionButton: { minWidth: 88, minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: colors.surface, borderWidth: 1, borderColor: '#C8795F' },
  suggestionText: { color: '#7D301E', fontSize: 18, fontWeight: '700' },
  nextButton: { minHeight: 62, alignItems: 'center', justifyContent: 'center', marginTop: 14, borderRadius: 16, backgroundColor: colors.green },
  nextButtonText: { color: colors.surface, fontSize: 20, fontWeight: '700' },
  pressed: { opacity: 0.82 },
});

