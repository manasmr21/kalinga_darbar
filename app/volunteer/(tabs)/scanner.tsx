import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  SafeAreaView,
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { horizontalScale, moderateScale, verticalScale } from "../../../utils/metrics";
import { ThemeColors, useTheme } from "../../../utils/theme";

const dummyGuest = {
  id: "KD-1042",
  name: "Aarav Rao",
  email: "aarav.rao@example.com",
  phone: "+1 555 012 4810",
  session: "Evening Session",
  seat: "Table 12",
  status: "Verified",
  checkInTime: "6:42 PM",
};

const VolunteerScanner = () => {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();
  const isFocused = useIsFocused();
  const [permission, requestPermission] = useCameraPermissions();
  const [isCapturing, setIsCapturing] = useState(false);
  const permissionRequested = useRef(false);

  useEffect(() => {
    if (!permission) return;
    if (permission.granted) return;
    if (!permissionRequested.current && permission.canAskAgain) {
      permissionRequested.current = true;
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleViewGuest = async () => {
    if (isCapturing) return;
    setIsCapturing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    router.push({
      pathname: "/volunteer/user-data",
      params: dummyGuest,
    });
    setIsCapturing(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={gradients.background} style={styles.gradient}>
        <View style={styles.container}>
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.8}
            >
              <Ionicons name="chevron-back" size={18} color={colors.textSecondary} />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>Scanner</Text>
            </View>
          </View>

          <Text style={styles.title}>Camera Scanner</Text>
          <Text style={styles.subtitle}>
            Align the guest QR inside the frame to capture their details.
          </Text>

          <View style={styles.cameraCard}>
            {permission?.granted ? (
              <>
                <View style={styles.cameraFrame}>
                  <CameraView
                    style={StyleSheet.absoluteFillObject}
                    facing="back"
                    active={isFocused}
                    barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
                  />
                  <View pointerEvents="none" style={styles.overlay}>
                    <View style={[styles.corner, styles.cornerTopLeft]} />
                    <View style={[styles.corner, styles.cornerTopRight]} />
                    <View style={[styles.corner, styles.cornerBottomLeft]} />
                    <View style={[styles.corner, styles.cornerBottomRight]} />
                    <View style={styles.scanLine} />
                  </View>
                </View>
                <Text style={styles.cameraHint}>Camera preview</Text>
              </>
            ) : (
              <View style={styles.permissionCard}>
                <Ionicons name="camera-outline" size={44} color={colors.textMuted} />
                <Text style={styles.permissionTitle}>Camera access needed</Text>
                <Text style={styles.permissionText}>
                  Allow camera access to scan guest QR codes.
                </Text>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={requestPermission}
                  activeOpacity={0.85}
                >
                  <Text style={styles.secondaryButtonText}>Grant Access</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, isCapturing && styles.primaryButtonDisabled]}
            onPress={handleViewGuest}
            activeOpacity={0.86}
            disabled={isCapturing}
          >
            {isCapturing ? (
              <>
                <ActivityIndicator size="small" color={colors.textOnPrimary} />
                <Text style={styles.primaryButtonText}>Capturing...</Text>
              </>
            ) : (
              <>
                <Text style={styles.primaryButtonText}>Capture</Text>
                <Ionicons name="camera" size={18} color={colors.textOnPrimary} />
              </>
            )}
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default VolunteerScanner;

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
      paddingHorizontal: horizontalScale(24),
      paddingVertical: verticalScale(20),
    },
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    backButton: {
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
    headerBadge: {
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentSoft,
      borderWidth: 1,
      borderColor: colors.border,
    },
    headerBadgeText: {
      fontSize: moderateScale(11),
      color: colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 1.1,
      fontWeight: "600",
    },
    title: {
      marginTop: verticalScale(12),
      fontSize: moderateScale(26),
      color: colors.textPrimary,
      fontWeight: "600",
      letterSpacing: 0.2,
    },
    subtitle: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(13),
      color: colors.textSecondary,
      lineHeight: moderateScale(18),
      maxWidth: horizontalScale(300),
    },
    cameraCard: {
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
    cameraFrame: {
      width: horizontalScale(260),
      height: horizontalScale(260),
      borderRadius: moderateScale(24),
      borderWidth: 2,
      borderColor: colors.accentPrimary,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surfaceSolid,
      overflow: "hidden",
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      alignItems: "center",
      justifyContent: "center",
    },
    corner: {
      position: "absolute",
      width: horizontalScale(24),
      height: horizontalScale(24),
      borderColor: colors.accentPrimary,
    },
    cornerTopLeft: {
      top: horizontalScale(10),
      left: horizontalScale(10),
      borderTopWidth: 3,
      borderLeftWidth: 3,
    },
    cornerTopRight: {
      top: horizontalScale(10),
      right: horizontalScale(10),
      borderTopWidth: 3,
      borderRightWidth: 3,
    },
    cornerBottomLeft: {
      bottom: horizontalScale(10),
      left: horizontalScale(10),
      borderBottomWidth: 3,
      borderLeftWidth: 3,
    },
    cornerBottomRight: {
      bottom: horizontalScale(10),
      right: horizontalScale(10),
      borderBottomWidth: 3,
      borderRightWidth: 3,
    },
    scanLine: {
      position: "absolute",
      height: verticalScale(2),
      width: "80%",
      backgroundColor: colors.accentPrimary,
      opacity: 0.6,
      top: "48%",
    },
    cameraHint: {
      marginTop: verticalScale(12),
      fontSize: moderateScale(12),
      color: colors.textSecondary,
      letterSpacing: 1.2,
      textTransform: "uppercase",
    },
    permissionCard: {
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      paddingVertical: verticalScale(20),
      paddingHorizontal: horizontalScale(12),
    },
    permissionTitle: {
      marginTop: verticalScale(10),
      fontSize: moderateScale(15),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    permissionText: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(12),
      color: colors.textSecondary,
      textAlign: "center",
      lineHeight: moderateScale(18),
      maxWidth: horizontalScale(240),
    },
    secondaryButton: {
      marginTop: verticalScale(14),
      paddingVertical: verticalScale(10),
      paddingHorizontal: horizontalScale(18),
      borderRadius: moderateScale(12),
      backgroundColor: colors.accentSoft,
      borderWidth: 1,
      borderColor: colors.border,
    },
    secondaryButtonText: {
      fontSize: moderateScale(12),
      color: colors.textPrimary,
      fontWeight: "600",
      letterSpacing: 0.4,
      textTransform: "uppercase",
    },
    primaryButton: {
      marginTop: verticalScale(18),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: horizontalScale(8),
      paddingVertical: verticalScale(14),
      borderRadius: moderateScale(14),
      backgroundColor: colors.accentPrimary,
    },
    primaryButtonDisabled: {
      opacity: 0.7,
    },
    primaryButtonText: {
      fontSize: moderateScale(15),
      color: colors.textOnPrimary,
      fontWeight: "700",
      letterSpacing: 0.3,
    },
  });
