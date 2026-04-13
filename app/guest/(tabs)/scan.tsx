import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppHeader from "../../../components/AppHeader";
import { clearStoredRole } from "../../../utils/auth";
import {
  formatCountdown,
  getEventCountdownMs,
  getLiquourCooldownRemainingMs,
  getLiquourCooldownUntil,
  guestEventMeta,
  isGuestEventId,
  startLiquourCooldown,
} from "../../../utils/guestEvents";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../../utils/metrics";
import { ThemeColors, useTheme } from "../../../utils/theme";

const TOTAL_SECONDS = 15 * 60;

const GuestScan = () => {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();
  const params = useLocalSearchParams<{ eventId?: string | string[] }>();
  const isFocused = useIsFocused();
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [liquourCooldownUntil, setLiquourCooldownUntil] = useState<
    number | null
  >(null);
  const [isSavingLiquourScan, setIsSavingLiquourScan] = useState(false);

  const rawEventId = Array.isArray(params.eventId)
    ? params.eventId[0]
    : params.eventId;
  const selectedEventId =
    rawEventId && isGuestEventId(rawEventId) ? rawEventId : "entry";
  const selectedEvent = guestEventMeta[selectedEventId];

  const unlockCountdownMs = getEventCountdownMs(
    selectedEventId,
    new Date(nowMs),
  );
  const liquourCooldownMs =
    selectedEventId === "liquour"
      ? getLiquourCooldownRemainingMs(liquourCooldownUntil, nowMs)
      : 0;
  const isLockedByTime = unlockCountdownMs > 0;
  const isLockedByCooldown = liquourCooldownMs > 0;
  const canPresentPass = !isLockedByTime && !isLockedByCooldown;

  const handleLogout = async () => {
    try {
      await clearStoredRole();
    } finally {
      router.replace("/login");
    }
  };

  useEffect(() => {
    if (!isFocused) {
      return;
    }

    let isMounted = true;

    const syncLiquourCooldown = async () => {
      const storedCooldown = await getLiquourCooldownUntil();

      if (isMounted) {
        setLiquourCooldownUntil(storedCooldown);
        setNowMs(Date.now());
      }
    };

    syncLiquourCooldown();

    return () => {
      isMounted = false;
    };
  }, [isFocused]);

  useEffect(() => {
    if (!isFocused) {
      return;
    }

    const interval = setInterval(() => {
      setNowMs(Date.now());
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : TOTAL_SECONDS));
    }, 1000);

    return () => clearInterval(interval);
  }, [isFocused]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timerLabel = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

  const handleLiquourScan = async () => {
    if (
      selectedEventId !== "liquour" ||
      !canPresentPass ||
      isSavingLiquourScan
    ) {
      return;
    }

    setIsSavingLiquourScan(true);

    try {
      const cooldownUntil = await startLiquourCooldown(Date.now());
      setLiquourCooldownUntil(cooldownUntil);
      router.replace("/guest");
    } finally {
      setIsSavingLiquourScan(false);
    }
  };

  const headerSubtitle = canPresentPass
    ? selectedEvent.description
    : isLockedByCooldown
      ? `Liquour is cooling down for ${formatCountdown(liquourCooldownMs)}.`
      : `${selectedEvent.label} unlocks in ${formatCountdown(unlockCountdownMs)}.`;

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={gradients.background} style={styles.gradient}>
        <View pointerEvents="none" style={styles.orbWarm} />
        <View pointerEvents="none" style={styles.orbCool} />
        <View style={styles.container}>
          <AppHeader
            containerStyle={styles.headerWrap}
            overline="Scan"
            title={`${selectedEvent.label} QR Pass`}
            subtitle={headerSubtitle}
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
          <View style={styles.content}>
            {canPresentPass ? (
              <>
                <View style={styles.qrCard}>
                  <View style={styles.qrImageWrap}>
                    <Image
                      source={require("../../../assets/images/QRCode.png")}
                      style={styles.qrImage}
                    />
                  </View>
                </View>

                <Text style={styles.sessionLabel}>Session Timer</Text>
                <View style={styles.timerPill}>
                  <Text style={styles.timerText}>{timerLabel}</Text>
                </View>
              </>
            ) : (
              <View style={styles.lockedCard}>
                <View style={styles.lockedIconWrap}>
                  <Ionicons
                    name={
                      isLockedByCooldown ? "hourglass-outline" : "lock-closed"
                    }
                    size={moderateScale(28)}
                    color={colors.accentWarm}
                  />
                </View>
                <Text style={styles.lockedTitle}>
                  {isLockedByCooldown
                    ? "Liquour cooldown is active"
                    : `${selectedEvent.label} is not active yet`}
                </Text>
                <Text style={styles.lockedTimer}>
                  {formatCountdown(
                    isLockedByCooldown ? liquourCooldownMs : unlockCountdownMs,
                  )}
                </Text>
              </View>
            )}

            {selectedEventId === "liquour" && canPresentPass ? (
              <TouchableOpacity
                style={[
                  styles.primaryButton,
                  isSavingLiquourScan && styles.primaryButtonDisabled,
                ]}
                onPress={handleLiquourScan}
                activeOpacity={0.86}
                disabled={isSavingLiquourScan}
              >
                {isSavingLiquourScan ? (
                  <ActivityIndicator
                    size="small"
                    color={colors.textOnPrimary}
                  />
                ) : (
                  <Ionicons
                    name="checkmark-circle"
                    size={moderateScale(18)}
                    color={colors.textOnPrimary}
                  />
                )}
                <Text style={styles.primaryButtonText}>
                  {isSavingLiquourScan ? "Updating..." : "Mark Liquour Scanned"}
                </Text>
              </TouchableOpacity>
            ) : null}

            <Text style={styles.helperText}>
              {selectedEventId === "liquour" && canPresentPass
                ? "Tap after the counter scans this pass. Liquour will be disabled for the next 15 minutes."
                : canPresentPass
                  ? "This code refreshes automatically every 15 minutes."
                  : "This pass will activate automatically when the timer ends."}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default GuestScan;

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
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: horizontalScale(22),
    },
    eventCard: {
      width: "100%",
      maxWidth: horizontalScale(320),
      alignItems: "center",
      paddingHorizontal: horizontalScale(20),
      paddingVertical: verticalScale(16),
      borderRadius: moderateScale(20),
      backgroundColor: colors.surfaceSolid,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: verticalScale(18),
    },
    eventPill: {
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentSoft,
      borderWidth: 1,
      borderColor: colors.border,
    },
    eventPillText: {
      fontSize: moderateScale(11),
      color: colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 1.2,
      fontWeight: "700",
    },
    eventWindowLabel: {
      marginTop: verticalScale(10),
      fontSize: moderateScale(12),
      color: colors.textMuted,
      textTransform: "uppercase",
      letterSpacing: 1.1,
    },
    accessStatus: {
      marginTop: verticalScale(8),
      fontSize: moderateScale(18),
      fontWeight: "700",
      textAlign: "center",
    },
    accessStatusActive: {
      color: colors.accentWarm,
    },
    accessStatusInactive: {
      color: colors.textSecondary,
    },
    qrCard: {
      position: "relative",
      padding: moderateScale(22),
      borderRadius: moderateScale(26),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
      shadowColor: colors.shadow,
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 8,
    },
    lockedCard: {
      width: "100%",
      maxWidth: horizontalScale(320),
      alignItems: "center",
      paddingHorizontal: horizontalScale(22),
      paddingVertical: verticalScale(24),
      borderRadius: moderateScale(26),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
    },
    lockedIconWrap: {
      width: moderateScale(64),
      height: moderateScale(64),
      borderRadius: moderateScale(22),
      backgroundColor: colors.surfaceSolid,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    lockedTitle: {
      marginTop: verticalScale(16),
      fontSize: moderateScale(17),
      color: colors.textPrimary,
      fontWeight: "700",
      textAlign: "center",
    },
    lockedTimer: {
      marginTop: verticalScale(12),
      fontSize: moderateScale(30),
      color: colors.accentWarm,
      fontWeight: "700",
      letterSpacing: 1.2,
    },
    qrImage: {
      width: horizontalScale(220),
      height: horizontalScale(220),
      borderRadius: moderateScale(10),
      resizeMode: "contain",
    },
    qrImageWrap: {
      padding: moderateScale(12),
      borderRadius: moderateScale(18),
      backgroundColor: colors.qrBackground,
      borderWidth: 2,
      borderColor: colors.qrBorder,
    },
    sessionLabel: {
      marginTop: verticalScale(22),
      fontSize: moderateScale(13),
      color: colors.textSecondary,
      letterSpacing: 3,
      textTransform: "uppercase",
    },
    timerPill: {
      marginTop: verticalScale(14),
      paddingHorizontal: horizontalScale(28),
      paddingVertical: verticalScale(12),
      borderRadius: moderateScale(999),
      backgroundColor: colors.timerBackground,
      borderWidth: 1.5,
      borderColor: colors.accentGold,
    },
    timerText: {
      fontSize: moderateScale(32),
      color: colors.timerText,
      fontWeight: "700",
      letterSpacing: 1.5,
    },
    helperText: {
      marginTop: verticalScale(16),
      fontSize: moderateScale(12),
      color: colors.textMuted,
      textAlign: "center",
      maxWidth: horizontalScale(260),
      lineHeight: moderateScale(18),
    },
    primaryButton: {
      marginTop: verticalScale(20),
      minWidth: horizontalScale(220),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: horizontalScale(8),
      paddingHorizontal: horizontalScale(22),
      paddingVertical: verticalScale(14),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentPrimary,
    },
    primaryButtonDisabled: {
      opacity: 0.7,
    },
    primaryButtonText: {
      fontSize: moderateScale(13),
      color: colors.textOnPrimary,
      fontWeight: "700",
      letterSpacing: 0.4,
    },
  });
