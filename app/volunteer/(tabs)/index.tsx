import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useMemo } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { horizontalScale, moderateScale, verticalScale } from "../../../utils/metrics";
import { ThemeColors, useTheme } from "../../../utils/theme";
import AppHeader from "../../../components/AppHeader";
import { clearStoredRole } from "../../../utils/auth";

const VolunteerHome = () => {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await clearStoredRole();
    } finally {
      router.replace("/login");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={gradients.background} style={styles.gradient}>
        <View style={styles.container}>
          <AppHeader
            roleLabel="Volunteer"
            rightSlot={
              <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
                activeOpacity={0.86}
              >
                <Text style={styles.logoutText}>Log out</Text>
              </TouchableOpacity>
            }
          />
          <TouchableOpacity
            style={styles.scannerCard}
            onPress={() => router.push("/volunteer/scanner")}
            activeOpacity={0.86}
          >
            <View style={styles.scannerFrame}>
              <Ionicons name="qr-code-outline" size={72} color={colors.textMuted} />
              <View style={styles.scanLine} />
            </View>
            <Text style={styles.scannerHint}>Ready to scan</Text>
          </TouchableOpacity>

          <View style={styles.recentCard}>
            <Text style={styles.cardTitle}>Recently scanned</Text>
            <View style={styles.recentItem}>
              <Text style={styles.recentName}>Aarav Rao</Text>
              <Text style={styles.recentMeta}>KD-1042 - 6:42 PM</Text>
            </View>
            <View style={styles.recentItem}>
              <Text style={styles.recentName}>Maya Patel</Text>
              <Text style={styles.recentMeta}>KD-1038 - 6:35 PM</Text>
            </View>
          </View>

        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default VolunteerHome;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: colors.background,
    },
    gradient: {
      flex: 1,
    },
    container: {
      flex: 1,
      paddingHorizontal: horizontalScale(22),
      paddingBottom: verticalScale(20),
    },
    logoutButton: {
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentSoft,
      borderWidth: 1,
      borderColor: colors.border,
    },
    logoutText: {
      fontSize: moderateScale(11),
      color: colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 1.1,
      fontWeight: "600",
    },
    scannerCard: {
      marginTop: verticalScale(22),
      alignItems: "center",
      paddingVertical: verticalScale(18),
      paddingHorizontal: horizontalScale(18),
      borderRadius: moderateScale(22),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
      shadowColor: colors.shadow,
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 10 },
      elevation: 8,
    },
    scannerFrame: {
      width: horizontalScale(240),
      height: horizontalScale(240),
      borderRadius: moderateScale(22),
      borderWidth: 2,
      borderColor: colors.accentPrimary,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surfaceSolid,
      overflow: "hidden",
    },
    scanLine: {
      position: "absolute",
      height: verticalScale(2),
      width: "80%",
      backgroundColor: colors.accentPrimary,
      opacity: 0.6,
      top: "48%",
    },
    scannerHint: {
      marginTop: verticalScale(12),
      fontSize: moderateScale(12),
      color: colors.textSecondary,
      letterSpacing: 1.2,
      textTransform: "uppercase",
    },
    recentCard: {
      marginTop: verticalScale(16),
      padding: moderateScale(16),
      borderRadius: moderateScale(18),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
    },
    cardTitle: {
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "700",
      letterSpacing: 0.4,
      textTransform: "uppercase",
    },
    recentItem: {
      marginTop: verticalScale(10),
    },
    recentName: {
      fontSize: moderateScale(14),
      color: colors.textPrimary,
      fontWeight: "600",
    },
    recentMeta: {
      marginTop: verticalScale(4),
      fontSize: moderateScale(12),
      color: colors.textSecondary,
    },
  });
