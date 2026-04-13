import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Linking,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppHeader from "../../../components/AppHeader";
import { clearStoredRole } from "../../../utils/auth";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../../utils/metrics";
import { ThemeColors, useTheme } from "../../../utils/theme";

const HOLD_DURATION_MS = 3000;
const HOLD_TICK_MS = 100;

const guestProfile = {
  name: "Subham Dash",
  guestId: "KD-1042",
  status: "Verified",
  checkInTime: "6:33 PM",
  phone: "+91 98765 10420",
  email: "subham.dash@example.com",
  companion: "Rajesh Das",
  room: "Suite 204",
  dressCode: "Formal",
  transport: "Arranged",
  mealPreference: "Vegetarian",
  event: "Kalinga Darbar Celebration",
  venue: "Atrium Hall",
};

const guestDetails = [
  { label: "Guest Name", value: guestProfile.name },
  { label: "Guest ID", value: guestProfile.guestId },
  { label: "Status", value: guestProfile.status },
  { label: "Check-in", value: guestProfile.checkInTime },
  { label: "Phone", value: guestProfile.phone },
  { label: "Email", value: guestProfile.email },
  { label: "Companion", value: guestProfile.companion },
  { label: "Room", value: guestProfile.room },
  { label: "Dress Code", value: guestProfile.dressCode },
  { label: "Transport", value: guestProfile.transport },
  { label: "Meal Pref", value: guestProfile.mealPreference },
  { label: "Event", value: guestProfile.event },
  { label: "Venue", value: guestProfile.venue },
];

const nearbyMapsLinks = [
  {
    id: "hospitals",
    title: "Nearby Hospitals",
    subtitle: "Open Google Maps for hospitals near you",
    icon: "medkit-outline" as const,
    url: "https://www.google.com/maps/search/?api=1&query=hospitals+near+me",
  },
  {
    id: "pharmacies",
    title: "Nearby Pharmacies",
    subtitle: "Open Google Maps for pharmacies near you",
    icon: "storefront-outline" as const,
    url: "https://www.google.com/maps/search/?api=1&query=pharmacy+near+me",
  },
];

const GuestSos = () => {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();
  const [holdProgressMs, setHoldProgressMs] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const holdStartTimeRef = useRef<number | null>(null);
  const holdTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasTriggeredRef = useRef(false);

  const holdProgressRatio = Math.min(holdProgressMs / HOLD_DURATION_MS, 1);
  const holdProgressWidth = `${holdProgressRatio * 100}%`;
  const secondsRemaining = Math.max(
    0,
    Math.ceil((HOLD_DURATION_MS - holdProgressMs) / 1000),
  );

  const clearHoldTimers = () => {
    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }

    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
  };

  const handleLogout = async () => {
    try {
      await clearStoredRole();
    } finally {
      router.replace("/login");
    }
  };

  const triggerSosPreview = () => {
    clearHoldTimers();
    hasTriggeredRef.current = true;
    setIsHolding(false);
    setHoldProgressMs(HOLD_DURATION_MS);
    setIsAlertVisible(true);
  };

  const handlePressIn = () => {
    if (isAlertVisible) {
      return;
    }

    hasTriggeredRef.current = false;
    holdStartTimeRef.current = Date.now();
    setIsHolding(true);
    setHoldProgressMs(0);

    holdTimeoutRef.current = setTimeout(triggerSosPreview, HOLD_DURATION_MS);

    holdIntervalRef.current = setInterval(() => {
      if (!holdStartTimeRef.current) {
        return;
      }

      setHoldProgressMs(
        Math.min(Date.now() - holdStartTimeRef.current, HOLD_DURATION_MS),
      );
    }, HOLD_TICK_MS);
  };

  const handlePressOut = () => {
    if (hasTriggeredRef.current) {
      return;
    }

    clearHoldTimers();
    holdStartTimeRef.current = null;
    setIsHolding(false);
    setHoldProgressMs(0);
  };

  const handleCloseAlert = () => {
    setIsAlertVisible(false);
    holdStartTimeRef.current = null;
    hasTriggeredRef.current = false;
    setIsHolding(false);
    setHoldProgressMs(0);
  };

  const handleOpenNearbyMap = async (url: string) => {
    await Linking.openURL(url);
  };

  useEffect(() => {
    return () => {
      clearHoldTimers();
    };
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={gradients.background} style={styles.gradient}>
        <View pointerEvents="none" style={styles.orbWarm} />
        <View pointerEvents="none" style={styles.orbCool} />
        <View style={styles.container}>
          <AppHeader
            containerStyle={styles.headerWrap}
            overline="SOS"
            title="Emergency Support"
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

          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.heroCard}>
              <Text style={styles.heroTitle}>Need immediate assistance?</Text>
              <Text style={styles.heroSubtitle}>
                Hold the button below for 3 full seconds. Releasing early will
                cancel the alert.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.sosButtonWrap}
              activeOpacity={0.94}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <LinearGradient
                colors={["#8A1017", "#D2363F"]}
                style={styles.sosButton}
              >
                <View
                  style={[styles.sosProgressFill, { width: holdProgressWidth }]}
                />
                <View style={styles.sosContent}>
                  <Text style={styles.sosLabel}>SOS</Text>
                  <Text style={styles.sosSubLabel}>
                    {isHolding
                      ? `Keep holding... ${secondsRemaining}s`
                      : "Press and hold for 3 seconds"}
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.mapCard}>
              <Text style={styles.mapCardTitle}>Nearby emergency places</Text>
              <View style={styles.mapActions}>
                {nearbyMapsLinks.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.mapActionButton}
                    onPress={() => handleOpenNearbyMap(item.url)}
                    activeOpacity={0.86}
                  >
                    <View style={styles.mapActionIconWrap}>
                      <Ionicons
                        name={item.icon}
                        size={moderateScale(18)}
                        color={colors.accentWarm}
                      />
                    </View>
                    <View style={styles.mapActionTextWrap}>
                      <Text style={styles.mapActionTitle}>{item.title}</Text>
                      <Text style={styles.mapActionSubtitle}>
                        {item.subtitle}
                      </Text>
                    </View>
                    <Ionicons
                      name="open-outline"
                      size={moderateScale(18)}
                      color={colors.textMuted}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>

        <Modal
          animationType="fade"
          transparent
          visible={isAlertVisible}
          onRequestClose={handleCloseAlert}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <ScrollView
                contentContainerStyle={styles.modalContent}
                showsVerticalScrollIndicator={false}
              >
                <View style={styles.modalIconWrap}>
                  <Ionicons
                    name="warning"
                    size={moderateScale(22)}
                    color={colors.textOnPrimary}
                  />
                </View>
                <Text style={styles.modalTitle}>SOS Alert Preview</Text>
                <Text style={styles.modalMessage}>
                  {guestProfile.name} need immediate help
                </Text>
                <Text style={styles.modalCaption}>
                  This is a preview popup. Later this action can place the SOS
                  call to the organizer.
                </Text>

                <View style={styles.modalDivider} />

                {guestDetails.map((detail) => (
                  <View key={detail.label} style={styles.detailRow}>
                    <Text style={styles.detailLabel}>{detail.label}</Text>
                    <Text style={styles.detailValue}>{detail.value}</Text>
                  </View>
                ))}

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={handleCloseAlert}
                  activeOpacity={0.86}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default GuestSos;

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
      paddingBottom: verticalScale(24),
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
    content: {
      flexGrow: 1,
      paddingHorizontal: horizontalScale(22),
      justifyContent: "center",
      marginTop: verticalScale(30),
      paddingBottom: verticalScale(24),
    },
    heroCard: {
      alignSelf: "center",
      paddingHorizontal: moderateScale(18),
      paddingVertical: moderateScale(18),
      borderRadius: moderateScale(24),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
      alignItems: "center",
    },
    alertBadge: {
      width: moderateScale(48),
      height: moderateScale(48),
      borderRadius: moderateScale(16),
      backgroundColor: "#C52D37",
      alignItems: "center",
      justifyContent: "center",
    },
    heroTitle: {
      marginTop: verticalScale(14),
      fontSize: moderateScale(20),
      color: colors.textPrimary,
      fontWeight: "700",
      textAlign: "center",
    },
    heroSubtitle: {
      marginTop: verticalScale(7),
      fontSize: moderateScale(12),
      lineHeight: moderateScale(19),
      color: colors.textSecondary,
      textAlign: "center",
      maxWidth: horizontalScale(235),
    },
    sosButtonWrap: {
      marginTop: verticalScale(22),
      width: "100%",
      borderRadius: moderateScale(34),
      overflow: "hidden",
      borderWidth: 1,
      borderColor: "#D2363F",
      shadowColor: colors.shadow,
      shadowOpacity: 0.12,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 8 },
      elevation: 8,
    },
    sosButton: {
      minHeight: verticalScale(250),
      justifyContent: "center",
      paddingHorizontal: horizontalScale(30),
      paddingVertical: verticalScale(18),
    },
    sosProgressFill: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      backgroundColor: "rgba(255,255,255,0.12)",
    },
    sosContent: {
      alignItems: "center",
      justifyContent: "center",
    },
    sosLabel: {
      fontSize: moderateScale(56),
      color: "#FFF6F6",
      fontWeight: "800",
      letterSpacing: 2.4,
    },
    sosSubLabel: {
      marginTop: verticalScale(8),
      fontSize: moderateScale(16),
      color: "#FFE2E4",
      fontWeight: "600",
      textAlign: "center",
    },
    mapCard: {
      marginTop: verticalScale(18),
      padding: moderateScale(18),
      borderRadius: moderateScale(22),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
    },
    mapCardTitle: {
      fontSize: moderateScale(14),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    mapActions: {
      marginTop: verticalScale(12),
      gap: verticalScale(10),
    },
    mapActionButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: horizontalScale(14),
      paddingVertical: verticalScale(14),
      borderRadius: moderateScale(18),
      backgroundColor: colors.surfaceSolid,
      borderWidth: 1,
      borderColor: colors.border,
    },
    mapActionIconWrap: {
      width: moderateScale(38),
      height: moderateScale(38),
      borderRadius: moderateScale(12),
      backgroundColor: colors.accentSoft,
      alignItems: "center",
      justifyContent: "center",
      marginRight: horizontalScale(12),
    },
    mapActionTextWrap: {
      flex: 1,
      marginRight: horizontalScale(10),
    },
    mapActionTitle: {
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    mapActionSubtitle: {
      marginTop: verticalScale(3),
      fontSize: moderateScale(12),
      lineHeight: moderateScale(17),
      color: colors.textSecondary,
    },
    infoCard: {
      marginTop: verticalScale(18),
      padding: moderateScale(18),
      borderRadius: moderateScale(20),
      backgroundColor: colors.surfaceSolid,
      borderWidth: 1,
      borderColor: colors.border,
    },
    infoTitle: {
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "700",
      marginBottom: verticalScale(10),
    },
    previewRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: verticalScale(7),
    },
    previewLabel: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 1.1,
      textTransform: "uppercase",
    },
    previewValue: {
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "600",
      textAlign: "right",
      maxWidth: horizontalScale(170),
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(7, 9, 12, 0.78)",
      justifyContent: "center",
      paddingHorizontal: horizontalScale(22),
    },
    modalCard: {
      maxHeight: "82%",
      borderRadius: moderateScale(28),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
      overflow: "hidden",
    },
    modalContent: {
      padding: moderateScale(22),
    },
    modalIconWrap: {
      width: moderateScale(52),
      height: moderateScale(52),
      borderRadius: moderateScale(18),
      backgroundColor: "#C52D37",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
    },
    modalTitle: {
      marginTop: verticalScale(16),
      fontSize: moderateScale(22),
      color: colors.textPrimary,
      fontWeight: "700",
      textAlign: "center",
    },
    modalMessage: {
      marginTop: verticalScale(10),
      fontSize: moderateScale(18),
      color: colors.accentWarm,
      fontWeight: "700",
      textAlign: "center",
    },
    modalCaption: {
      marginTop: verticalScale(8),
      fontSize: moderateScale(12),
      lineHeight: moderateScale(18),
      color: colors.textSecondary,
      textAlign: "center",
    },
    modalDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginTop: verticalScale(18),
      marginBottom: verticalScale(10),
      opacity: 0.6,
    },
    detailRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: verticalScale(8),
      gap: horizontalScale(12),
    },
    detailLabel: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      textTransform: "uppercase",
      letterSpacing: 1.1,
    },
    detailValue: {
      flex: 1,
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "600",
      textAlign: "right",
    },
    closeButton: {
      marginTop: verticalScale(18),
      paddingVertical: verticalScale(14),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    closeButtonText: {
      fontSize: moderateScale(13),
      color: colors.textOnPrimary,
      fontWeight: "700",
      letterSpacing: 0.6,
      textTransform: "uppercase",
    },
  });
