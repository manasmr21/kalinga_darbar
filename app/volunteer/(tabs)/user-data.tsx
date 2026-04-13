import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { horizontalScale, moderateScale, verticalScale } from "../../../utils/metrics";
import { ThemeColors, useTheme } from "../../../utils/theme";

type GuestParams = {
  id?: string | string[];
  name?: string | string[];
  email?: string | string[];
  phone?: string | string[];
  session?: string | string[];
  seat?: string | string[];
  status?: string | string[];
  checkInTime?: string | string[];
};

const fallbackGuest = {
  id: "KD-1042",
  name: "Aarav Rao",
  email: "aarav.rao@example.com",
  phone: "+1 555 012 4810",
  session: "Evening Session",
  seat: "Table 12",
  status: "Verified",
  checkInTime: "6:42 PM",
};

const getParamValue = (value: string | string[] | undefined, fallback: string) =>
  Array.isArray(value) ? value[0] : value ?? fallback;

const VolunteerUserData = () => {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();
  const params = useLocalSearchParams<GuestParams>();

  const guest = {
    id: getParamValue(params.id, fallbackGuest.id),
    name: getParamValue(params.name, fallbackGuest.name),
    email: getParamValue(params.email, fallbackGuest.email),
    phone: getParamValue(params.phone, fallbackGuest.phone),
    session: getParamValue(params.session, fallbackGuest.session),
    seat: getParamValue(params.seat, fallbackGuest.seat),
    status: getParamValue(params.status, fallbackGuest.status),
    checkInTime: getParamValue(params.checkInTime, fallbackGuest.checkInTime),
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={gradients.background} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={18} color={colors.textSecondary} />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.overline}>Guest Data</Text>
            <Text style={styles.title}>{guest.name}</Text>
            <Text style={styles.subtitle}>ID {guest.id}</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.label}>Status</Text>
              <Text style={styles.value}>{guest.status}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Session</Text>
              <Text style={styles.value}>{guest.session}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Seat</Text>
              <Text style={styles.value}>{guest.seat}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Check-in</Text>
              <Text style={styles.value}>{guest.checkInTime}</Text>
            </View>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <Text style={styles.cardTitle}>Contact</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>{guest.email}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Phone</Text>
              <Text style={styles.value}>{guest.phone}</Text>
            </View>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <Text style={styles.cardTitle}>Notes</Text>
            <Text style={styles.noteText}>
              VIP seating requested. Vegetarian meal preference on file.
            </Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default VolunteerUserData;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: colors.background,
    },
    gradient: {
      flex: 1,
    },
    content: {
      paddingHorizontal: horizontalScale(22),
      paddingTop: verticalScale(18),
      paddingBottom: verticalScale(40),
    },
    backButton: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: horizontalScale(6),
      paddingVertical: verticalScale(6),
      paddingHorizontal: horizontalScale(4),
    },
    backText: {
      fontSize: moderateScale(13),
      color: colors.textSecondary,
      fontWeight: "600",
    },
    header: {
      marginTop: verticalScale(12),
      marginBottom: verticalScale(16),
    },
    overline: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 2.4,
      textTransform: "uppercase",
    },
    title: {
      marginTop: verticalScale(8),
      fontSize: moderateScale(28),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    subtitle: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(13),
      color: colors.textSecondary,
    },
    card: {
      backgroundColor: colors.surfaceElevated,
      borderRadius: moderateScale(20),
      padding: moderateScale(18),
      borderWidth: 1,
      borderColor: colors.cardBorder,
      shadowColor: colors.shadow,
      shadowOpacity: 0.08,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
    sectionCard: {
      marginTop: verticalScale(16),
    },
    cardTitle: {
      fontSize: moderateScale(14),
      color: colors.textPrimary,
      fontWeight: "700",
      marginBottom: verticalScale(10),
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: verticalScale(10),
    },
    label: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 1.3,
      textTransform: "uppercase",
    },
    value: {
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "600",
      textAlign: "right",
      maxWidth: horizontalScale(180),
    },
    noteText: {
      fontSize: moderateScale(12),
      color: colors.textSecondary,
      lineHeight: moderateScale(18),
    },
  });
