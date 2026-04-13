import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { horizontalScale, moderateScale, verticalScale } from "../../../utils/metrics";
import { ThemeColors, useTheme } from "../../../utils/theme";
import AppHeader from "../../../components/AppHeader";

const VolunteerDashboard = () => {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={gradients.background} style={styles.gradient}>
        <View pointerEvents="none" style={styles.orbWarm} />
        <View pointerEvents="none" style={styles.orbCool} />
        <AppHeader
          roleLabel="Volunteer"
          containerStyle={styles.headerWrap}
          overline="Dashboard"
          title="Volunteer Dashboard"
          subtitle="Shift overview and live check-in activity at a glance."
        />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={[styles.card, styles.heroCard]}>
            <View style={styles.heroHeader}>
              <Text style={styles.cardEyebrow}>Active Shift</Text>
              <View style={styles.statusPill}>
                <Text style={styles.statusText}>Live</Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>Evening Check-in</Text>
            <Text style={styles.heroSubtitle}>Atrium Desk - Team A</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Lead</Text>
              <Text style={styles.infoValue}>Ritika Sharma</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Shift Window</Text>
              <Text style={styles.infoValue}>6:00 PM to 9:00 PM</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Coverage</Text>
              <Text style={styles.infoValue}>Main entry + Lounge</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, styles.statCardSpacer]}>
              <Text style={styles.statLabel}>Total Checked In</Text>
              <Text style={styles.statValue}>152</Text>
              <Text style={styles.statCaption}>All scans</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Liquor</Text>
              <Text style={styles.statValue}>64</Text>
              <Text style={styles.statCaption}>Dispensed</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, styles.statCardSpacer]}>
              <Text style={styles.statLabel}>Total Lunch</Text>
              <Text style={styles.statValue}>112</Text>
              <Text style={styles.statCaption}>Served</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Dinner</Text>
              <Text style={styles.statValue}>96</Text>
              <Text style={styles.statCaption}>Served</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, styles.statCardSpacer]}>
              <Text style={styles.statLabel}>Liquor Timers</Text>
              <Text style={styles.statValue}>4</Text>
              <Text style={styles.statCaption}>Active cooldowns</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Gift Hampers</Text>
              <Text style={styles.statValue}>38</Text>
              <Text style={styles.statCaption}>Distributed</Text>
            </View>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <Text style={styles.cardTitle}>Recent Scans</Text>
            <View style={styles.scanItem}>
              <Text style={styles.scanTitle}>Aarav Rao</Text>
              <Text style={styles.scanMeta}>Liquor · 6:45 PM · Cooldown started</Text>
            </View>
            <View style={styles.scanItem}>
              <Text style={styles.scanTitle}>Maya Patel</Text>
              <Text style={styles.scanMeta}>Dinner · 6:41 PM · Served</Text>
            </View>
            <View style={styles.scanItem}>
              <Text style={styles.scanTitle}>Ishan Mehta</Text>
              <Text style={styles.scanMeta}>Lunch · 6:36 PM · Served</Text>
            </View>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <Text style={styles.cardTitle}>Support Contacts</Text>
            <View style={styles.supportRow}>
              <Text style={styles.supportLabel}>Operations</Text>
              <Text style={styles.supportValue}>+1 555 221 9044</Text>
            </View>
            <View style={styles.supportRow}>
              <Text style={styles.supportLabel}>Security</Text>
              <Text style={styles.supportValue}>Channel 2</Text>
            </View>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <Text style={styles.cardTitle}>Coverage Zones</Text>
            <View style={styles.chipRow}>
              <View style={styles.chip}>
                <Text style={styles.chipText}>Main Entry</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>VIP Lounge</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>Atrium</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>Patio</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default VolunteerDashboard;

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
      paddingTop: 0,
      paddingBottom: verticalScale(40),
    },
    headerWrap: {
      paddingHorizontal: horizontalScale(22),
    },
    orbWarm: {
      position: "absolute",
      width: horizontalScale(240),
      height: horizontalScale(240),
      borderRadius: 999,
      backgroundColor: colors.orbWarm,
      top: verticalScale(-80),
      right: horizontalScale(-120),
      opacity: 0.6,
    },
    orbCool: {
      position: "absolute",
      width: horizontalScale(280),
      height: horizontalScale(280),
      borderRadius: 999,
      backgroundColor: colors.orbCool,
      bottom: verticalScale(-140),
      left: horizontalScale(-140),
      opacity: 0.5,
    },
    card: {
      backgroundColor: colors.surfaceElevated,
      borderRadius: moderateScale(20),
      padding: moderateScale(18),
      borderWidth: 1,
      borderColor: colors.cardBorder,
      shadowColor: colors.shadow,
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 10 },
      elevation: 8,
    },
    heroCard: {
      marginTop: verticalScale(6),
    },
    heroHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    cardEyebrow: {
      fontSize: moderateScale(10),
      color: colors.textMuted,
      letterSpacing: 2.4,
      textTransform: "uppercase",
    },
    statusPill: {
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(4),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentSoft,
      borderWidth: 1,
      borderColor: colors.border,
    },
    statusText: {
      fontSize: moderateScale(10),
      color: colors.textSecondary,
      letterSpacing: 1.3,
      textTransform: "uppercase",
      fontWeight: "600",
    },
    heroTitle: {
      marginTop: verticalScale(12),
      fontSize: moderateScale(22),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    heroSubtitle: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(13),
      color: colors.textSecondary,
    },
    infoRow: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    infoLabel: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 1.4,
      textTransform: "uppercase",
    },
    infoValue: {
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "600",
      textAlign: "right",
      maxWidth: horizontalScale(180),
    },
    statsRow: {
      flexDirection: "row",
      marginTop: verticalScale(16),
    },
    statCard: {
      flex: 1,
      padding: moderateScale(16),
      borderRadius: moderateScale(18),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
      shadowColor: colors.shadow,
      shadowOpacity: 0.06,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
    statCardSpacer: {
      marginRight: horizontalScale(12),
    },
    statLabel: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 1.6,
      textTransform: "uppercase",
    },
    statValue: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(22),
      color: colors.textPrimary,
      fontWeight: "700",
      fontFamily: "serif",
    },
    statCaption: {
      marginTop: verticalScale(4),
      fontSize: moderateScale(11),
      color: colors.textSecondary,
    },
    sectionCard: {
      marginTop: verticalScale(16),
    },
    cardTitle: {
      fontSize: moderateScale(14),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    scanItem: {
      marginTop: verticalScale(12),
    },
    scanTitle: {
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "600",
    },
    scanMeta: {
      marginTop: verticalScale(4),
      fontSize: moderateScale(11),
      color: colors.textSecondary,
    },
    list: {
      marginTop: verticalScale(12),
    },
    listItem: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: verticalScale(10),
    },
    bullet: {
      width: horizontalScale(6),
      height: horizontalScale(6),
      borderRadius: 999,
      backgroundColor: colors.accentPrimary,
      marginTop: verticalScale(6),
      marginRight: horizontalScale(10),
    },
    listText: {
      flex: 1,
      fontSize: moderateScale(12),
      color: colors.textSecondary,
      lineHeight: moderateScale(18),
    },
    supportRow: {
      marginTop: verticalScale(10),
    },
    supportLabel: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 1.4,
      textTransform: "uppercase",
    },
    supportValue: {
      marginTop: verticalScale(4),
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "600",
    },
    chipRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: verticalScale(10),
    },
    chip: {
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentSoft,
      borderWidth: 1,
      borderColor: colors.border,
      marginRight: horizontalScale(8),
      marginBottom: verticalScale(8),
    },
    chipText: {
      fontSize: moderateScale(11),
      color: colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 1.1,
    },
  });
