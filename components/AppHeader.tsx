import { ReactNode, useMemo } from "react";
import {
  Image,
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../utils/metrics";
import { ThemeColors, useTheme } from "../utils/theme";

type AppHeaderProps = {
  roleLabel?: string;
  overline?: string;
  title?: string;
  subtitle?: string;
  containerStyle?: StyleProp<ViewStyle>;
  rightSlot?: ReactNode;
};

const baseHeaderTopPadding = verticalScale(10);

const AppHeader = ({
  overline,
  title,
  subtitle,
  containerStyle,
  rightSlot,
}: AppHeaderProps) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const showMeta = Boolean(overline || title || subtitle);
  const topInsetPadding =
    Platform.OS === "android" && insets.top > 0 ? insets.top : 0;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: baseHeaderTopPadding + topInsetPadding },
        showMeta ? styles.containerWithMeta : null,
        containerStyle,
      ]}
    >
      <View style={styles.row}>
        <View style={styles.brandGroup}>
          <Image
            source={require("../assets/images/logo-kd.png")}
            style={styles.logo}
          />
          <Text numberOfLines={1} style={styles.brandText}>
            Kalinga Darbar
          </Text>
        </View>
        <View style={styles.rightSlot}>{rightSlot}</View>
      </View>
      {showMeta ? (
        <View style={styles.meta}>
          {overline ? <Text style={styles.overline}>{overline}</Text> : null}
          {title ? <Text style={styles.title}>{title}</Text> : null}
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      ) : null}
    </View>
  );
};

export default AppHeader;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      paddingTop: baseHeaderTopPadding,
    },
    containerWithMeta: {
      paddingBottom: verticalScale(18),
    },
    row: {
      paddingVertical: verticalScale(6),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    brandGroup: {
      flexDirection: "row",
      alignItems: "center",
      minHeight: horizontalScale(48),
    },
    logo: {
      width: horizontalScale(48),
      height: horizontalScale(48),
      resizeMode: "contain",
    },
    rightSlot: {
      minHeight: horizontalScale(48),
      alignItems: "flex-end",
      justifyContent: "center",
    },
    brandText: {
      marginLeft: horizontalScale(3),
      fontSize: moderateScale(16),
      color: colors.accentWarm,
      textTransform: "uppercase",
      letterSpacing: 2.2,
      fontWeight: "700",
    },
    meta: {
      marginTop: verticalScale(16),
    },
    overline: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 2.6,
      textTransform: "uppercase",
    },
    title: {
      marginTop: verticalScale(4),
      fontSize: moderateScale(20),
      color: colors.textPrimary,
      fontWeight: "700",
      fontFamily: "serif",
    },
    subtitle: {
      marginTop: verticalScale(4),
      fontSize: moderateScale(13),
      color: colors.textSecondary,
      lineHeight: moderateScale(19),
      maxWidth: horizontalScale(280),
    },
  });
