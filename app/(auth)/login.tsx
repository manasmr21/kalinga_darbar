import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { horizontalScale, moderateScale, verticalScale } from "../../utils/metrics";
import { ThemeColors, useTheme } from "../../utils/theme";
import { AuthRole, setStoredRole } from "../../utils/auth";

const Login = () => {
  const { colors, statusBarStyle } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    if (isLoading) return;
    setIsLoading(true);
    setError(null);

    const userId = email.trim().toLowerCase();
    const userPassword = password.trim();

    if (!userId || !userPassword) {
      setError("Enter user ID and password.");
      setIsLoading(false);
      return;
    }

    let role: AuthRole | null = null;

    if (userId === "guest#07" && userPassword === "password") {
      role = "guest";
    }

    if (userId === "volunteer#07" && userPassword === "password") {
      role = "volunteer";
    }

    if (!role) {
      setError("Invalid credentials.");
      setIsLoading(false);
      return;
    }

    try {
      await setStoredRole(role);
      router.replace(role === "guest" ? "/guest" : "/volunteer");
    } catch (storageError) {
      setError("Unable to save your session. Please try again.");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true),
    );
    const hideSub = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false),
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style={statusBarStyle} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? verticalScale(24) : verticalScale(24)}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            keyboardVisible && styles.scrollContentKeyboard,
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "none"}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoWrap}>
            <Image
              source={require("../../assets/images/logo-kd.png")}
              style={styles.logo}
            />
          </View>

          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          <View style={styles.card}>
            <Text style={styles.label}>User ID</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="User ID"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
            />

            <Text style={[styles.label, styles.labelSpacing]}>Password</Text>
            <View style={styles.passwordRow}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, styles.passwordInput]}
              />
              <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
                style={styles.showButton}
              >
                <Text style={styles.showButtonText}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </TouchableOpacity>
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleLogin}
              activeOpacity={0.86}
              disabled={isLoading}
            >
              <Text style={styles.primaryButtonText}>
                {isLoading ? "Signing In..." : "Sign In"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: horizontalScale(24),
      paddingTop: verticalScale(24),
      paddingBottom: verticalScale(24),
      alignItems: "center",
      justifyContent: "center",
    },
    scrollContentKeyboard: {
      justifyContent: "flex-start",
      paddingBottom: verticalScale(120),
    },
    logoWrap: {
      alignItems: "center",
      marginBottom: verticalScale(16),
    },
    logo: {
      width: horizontalScale(110),
      height: horizontalScale(110),
      resizeMode: "contain",
    },
    title: {
      fontSize: moderateScale(28),
      color: colors.textPrimary,
      fontWeight: "700",
      textAlign: "center",
    },
    subtitle: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(14),
      color: colors.textSecondary,
      textAlign: "center",
    },
    card: {
      width: "100%",
      maxWidth: 520,
      marginTop: verticalScale(24),
      backgroundColor: colors.surface,
      borderRadius: moderateScale(20),
      padding: moderateScale(20),
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOpacity: 0.08,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 6 },
      elevation: 6,
    },
    label: {
      fontSize: moderateScale(12),
      color: colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 1,
      marginBottom: verticalScale(6),
    },
    labelSpacing: {
      marginTop: verticalScale(12),
    },
    input: {
      height: verticalScale(50),
      borderRadius: moderateScale(12),
      paddingHorizontal: horizontalScale(14),
      backgroundColor: colors.surfaceSolid,
      borderWidth: 1,
      borderColor: colors.border,
      fontSize: moderateScale(15),
      color: colors.textPrimary,
    },
    passwordRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: horizontalScale(10),
    },
    passwordInput: {
      flex: 1,
    },
    showButton: {
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(12),
      borderRadius: moderateScale(10),
      backgroundColor: colors.accentWarm,
    },
    showButtonText: {
      fontSize: moderateScale(12),
      color: colors.textOnPrimary,
      fontWeight: "600",
    },
    primaryButton: {
      marginTop: verticalScale(18),
      backgroundColor: colors.accentPrimary,
      paddingVertical: verticalScale(14),
      borderRadius: moderateScale(14),
      alignItems: "center",
    },
    primaryButtonText: {
      color: colors.textOnPrimary,
      fontSize: moderateScale(16),
      fontWeight: "700",
      letterSpacing: 0.3,
    },
    errorText: {
      marginTop: verticalScale(12),
      fontSize: moderateScale(12),
      color: colors.error,
      fontWeight: "600",
    },
  });
