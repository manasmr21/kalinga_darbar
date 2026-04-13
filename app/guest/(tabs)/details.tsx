import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppHeader from "../../../components/AppHeader";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../../utils/metrics";
import { ThemeColors, useTheme } from "../../../utils/theme";

type IconDef =
  | { set: "ion"; name: React.ComponentProps<typeof Ionicons>["name"] }
  | {
      set: "mci";
      name: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
    };

const renderIcon = (icon: IconDef, size: number, color: string) =>
  icon.set === "ion" ? (
    <Ionicons name={icon.name} size={size} color={color} />
  ) : (
    <MaterialCommunityIcons name={icon.name} size={size} color={color} />
  );

const guestName = "Shubham Dash";

const timelineByDay = {
  day1: [
    {
      time: "5:30 PM",
      icon: { set: "mci", name: "tea" } as IconDef,
      label: "Gates open and welcome tea",
    },
    {
      time: "6:00 PM",
      icon: { set: "ion", name: "ribbon" } as IconDef,
      label: "Reception ceremony begins",
    },
    {
      time: "6:45 PM",
      icon: { set: "ion", name: "camera" } as IconDef,
      label: "Family photo session",
    },
    {
      time: "7:15 PM",
      icon: { set: "ion", name: "restaurant" } as IconDef,
      label: "Dinner service and live counters",
    },
    {
      time: "8:15 PM",
      icon: { set: "ion", name: "musical-notes" } as IconDef,
      label: "Live music set",
    },
    {
      time: "9:00 PM",
      icon: { set: "ion", name: "wine" } as IconDef,
      label: "Closing toast",
    },
  ],
  day2: [
    {
      time: "9:00 AM",
      icon: { set: "mci", name: "tea" } as IconDef,
      label: "Breakfast service opens",
    },
    {
      time: "10:30 AM",
      icon: { set: "mci", name: "temple-hindu" } as IconDef,
      label: "Temple visit and blessings",
    },
    {
      time: "1:00 PM",
      icon: { set: "ion", name: "restaurant" } as IconDef,
      label: "Hosted lunch for guests",
    },
    {
      time: "4:30 PM",
      icon: { set: "mci", name: "palette" } as IconDef,
      label: "Mehendi and lounge session",
    },
    {
      time: "7:30 PM",
      icon: { set: "mci", name: "dance-ballroom" } as IconDef,
      label: "Sangeet celebration begins",
    },
    {
      time: "9:00 PM",
      icon: { set: "ion", name: "wine" } as IconDef,
      label: "Cocktail and dessert lounge",
    },
  ],
  day3: [
    {
      time: "8:30 AM",
      icon: { set: "ion", name: "sunny" } as IconDef,
      label: "Morning refreshments and gathering",
    },
    {
      time: "10:00 AM",
      icon: { set: "mci", name: "candelabra" } as IconDef,
      label: "Main ceremony rituals",
    },
    {
      time: "12:30 PM",
      icon: { set: "ion", name: "camera" } as IconDef,
      label: "Family portraits on stage",
    },
    {
      time: "2:00 PM",
      icon: { set: "ion", name: "restaurant" } as IconDef,
      label: "Celebration lunch service",
    },
    {
      time: "5:00 PM",
      icon: { set: "ion", name: "gift" } as IconDef,
      label: "Guest hampers and farewell notes",
    },
    {
      time: "6:30 PM",
      icon: { set: "ion", name: "bus" } as IconDef,
      label: "Departure assistance at lobby",
    },
  ],
};

type TimelineDay = keyof typeof timelineByDay;

const timelineTabs: { key: TimelineDay; label: string }[] = [
  { key: "day1", label: "Day 1" },
  { key: "day2", label: "Day 2" },
  { key: "day3", label: "Day 3" },
];

const highlights: { icon: IconDef; text: string }[] = [
  {
    icon: { set: "mci", name: "drama-masks" },
    text: "Stage program with cultural performances",
  },
  { icon: { set: "mci", name: "sofa" }, text: "Private family lounge access" },
  {
    icon: { set: "mci", name: "music-clef-treble" },
    text: "Live flute ensemble during dinner",
  },
  { icon: { set: "ion", name: "gift" }, text: "Gift collection at exit desk" },
];

const foodItems: { icon: IconDef; label: string }[] = [
  { icon: { set: "ion", name: "restaurant" }, label: "Dinner buffet" },
  { icon: { set: "ion", name: "flame" }, label: "Live counters" },
  { icon: { set: "mci", name: "cake-variant" }, label: "Dessert bar" },
  { icon: { set: "mci", name: "glass-cocktail" }, label: "Mocktail bar" },
  { icon: { set: "mci", name: "glass-tulip" }, label: "Liquor lounge" },
];

const guestServices: { icon: IconDef; label: string; value: string }[] = [
  {
    icon: { set: "ion", name: "clipboard" },
    label: "Check-in",
    value: "Atrium reception desk",
  },
  {
    icon: { set: "ion", name: "car" },
    label: "Parking",
    value: "North gate valet",
  },
  {
    icon: { set: "ion", name: "call" },
    label: "Help desk",
    value: "+1 555 218 7780",
  },
];

const guidelines: { icon: IconDef; text: string }[] = [
  {
    icon: { set: "ion", name: "id-card" },
    text: "Carry a photo ID for verification.",
  },
  {
    icon: { set: "ion", name: "qr-code" },
    text: "Keep your QR pass ready at check-in.",
  },
  {
    icon: { set: "ion", name: "volume-mute" },
    text: "Phones on silent during stage program.",
  },
];

const venueLandmarks: {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    id: "puri",
    title: "Puri Jagannath Temple",
    subtitle: "Puri",
    image:
      "https://images.unsplash.com/photo-1629723248038-8b3bc1ecce29?q=80&w=735&auto=format&fit=crop",
  },
  {
    id: "konark",
    title: "Konark Sun Temple",
    subtitle: "Konark",
    image:
      "https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "chilika",
    title: "Chilika Lake",
    subtitle: "Chilika",
    image:
      "https://images.unsplash.com/photo-1618843808465-befb4ad4a183?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: "dhauli",
    title: "Dhauli Shanti Stupa",
    subtitle: "Dhauli",
    image:
      "https://images.unsplash.com/photo-1709534725617-d165a86963a9?q=80&w=687&auto=format&fit=crop",
  },
];

const GuestDetails = () => {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [activeDay, setActiveDay] = useState<TimelineDay>("day1");
  const activeTimeline = timelineByDay[activeDay];

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={gradients.background} style={styles.gradient}>
        <View pointerEvents="none" style={styles.orbWarm} />
        <View pointerEvents="none" style={styles.orbCool} />
        <AppHeader
          containerStyle={styles.headerWrap}
          overline="Event"
          title={`Welcome, ${guestName}`}
          subtitle="Here is your full plan for the celebration."
        />
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.card, styles.summaryCard]}>
            <View style={styles.cardTitleRow}>
              <Ionicons
                name="trophy"
                size={moderateScale(14)}
                color={colors.accentWarm}
              />
              <Text style={styles.cardEyebrow}>Event Overview</Text>
            </View>
            <Text style={styles.summaryTitle}>Kalinga Darbar Celebration</Text>
            <View style={styles.subtitleRow}>
              <Ionicons
                name="location"
                size={moderateScale(14)}
                color={colors.textSecondary}
              />
              <Text style={styles.summarySubtitle}>
                March 13, 2026 • Atrium Hall
              </Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.infoRow}>
              <View style={styles.infoLabelRow}>
                <Ionicons
                  name="shield-checkmark"
                  size={moderateScale(13)}
                  color={colors.textMuted}
                />
                <Text style={styles.infoLabel}>Host</Text>
              </View>
              <Text style={styles.infoValue}>Kalinga Darbar</Text>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoLabelRow}>
                <Ionicons
                  name="time"
                  size={moderateScale(13)}
                  color={colors.textMuted}
                />
                <Text style={styles.infoLabel}>Access</Text>
              </View>
              <Text style={styles.infoValue}>5:30 PM – 9:30 PM</Text>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoLabelRow}>
                <Ionicons
                  name="shirt"
                  size={moderateScale(13)}
                  color={colors.textMuted}
                />
                <Text style={styles.infoLabel}>Dress Code</Text>
              </View>
              <Text style={styles.infoValue}>Festive formal</Text>
            </View>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <View style={styles.cardTitleRow}>
              <Ionicons
                name="hourglass"
                size={moderateScale(16)}
                color={colors.accentWarm}
              />
              <Text style={styles.cardTitle}>Timeline</Text>
            </View>
            <View style={styles.tabRow}>
              {timelineTabs.map((tab) => {
                const isActive = activeDay === tab.key;
                return (
                  <TouchableOpacity
                    key={tab.key}
                    style={[
                      styles.tabButton,
                      isActive && styles.tabButtonActive,
                    ]}
                    onPress={() => setActiveDay(tab.key)}
                    activeOpacity={0.86}
                  >
                    <Text
                      style={[styles.tabText, isActive && styles.tabTextActive]}
                    >
                      {tab.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {activeTimeline.map((slot, idx) => (
              <View key={`${activeDay}-${slot.time}`}>
                {idx > 0 && <View style={styles.scheduleDivider} />}
                <View style={styles.scheduleRow}>
                  <View style={styles.scheduleDot} />
                  <Text style={styles.scheduleTime}>{slot.time}</Text>
                  <View style={styles.scheduleIconWrap}>
                    {renderIcon(
                      slot.icon,
                      moderateScale(14),
                      colors.textSecondary,
                    )}
                  </View>
                  <Text style={styles.scheduleLabel}>{slot.label}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <View style={styles.cardTitleRow}>
              <Ionicons
                name="image"
                size={moderateScale(16)}
                color={colors.accentWarm}
              />
              <Text style={styles.cardTitle}>Nearby landmarks</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.galleryRow}
            >
              {venueLandmarks.map((spot) => (
                <View key={spot.id} style={styles.galleryCard}>
                  <Image
                    source={{ uri: spot.image }}
                    style={styles.galleryImage}
                  />
                  <LinearGradient
                    colors={["transparent", "rgba(0,0,0,0.75)"]}
                    style={styles.galleryOverlay}
                  >
                    <Text style={styles.galleryTitle}>{spot.title}</Text>
                    <Text style={styles.gallerySubtitle}>{spot.subtitle}</Text>
                  </LinearGradient>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <View style={styles.cardTitleRow}>
              <Ionicons
                name="sparkles"
                size={moderateScale(16)}
                color={colors.accentWarm}
              />
              <Text style={styles.cardTitle}>Ceremony highlights</Text>
            </View>
            <View style={styles.list}>
              {highlights.map((item) => (
                <View key={item.text} style={styles.listItem}>
                  <View style={styles.listIconWrap}>
                    {renderIcon(
                      item.icon,
                      moderateScale(16),
                      colors.textSecondary,
                    )}
                  </View>
                  <Text style={styles.listText}>{item.text}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <View style={styles.cardTitleRow}>
              <Ionicons
                name="fast-food"
                size={moderateScale(16)}
                color={colors.accentWarm}
              />
              <Text style={styles.cardTitle}>Food & beverages</Text>
            </View>
            <View style={styles.chipRow}>
              {foodItems.map((item) => (
                <View key={item.label} style={styles.chip}>
                  {renderIcon(
                    item.icon,
                    moderateScale(12),
                    colors.textSecondary,
                  )}
                  <Text style={styles.chipText}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <View style={styles.cardTitleRow}>
              <Ionicons
                name="headset"
                size={moderateScale(16)}
                color={colors.accentWarm}
              />
              <Text style={styles.cardTitle}>Guest services</Text>
            </View>
            {guestServices.map((svc, idx) => (
              <View key={svc.label}>
                {idx > 0 && <View style={styles.detailDivider} />}
                <View style={styles.detailRow}>
                  <View style={styles.detailIconWrap}>
                    {renderIcon(
                      svc.icon,
                      moderateScale(18),
                      colors.textSecondary,
                    )}
                  </View>
                  <View style={styles.detailContent}>
                    <Text style={styles.detailLabel}>{svc.label}</Text>
                    <Text style={styles.detailValue}>{svc.value}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <View style={[styles.card, styles.sectionCard]}>
            <View style={styles.cardTitleRow}>
              <Ionicons
                name="checkmark-circle"
                size={moderateScale(16)}
                color={colors.accentWarm}
              />
              <Text style={styles.cardTitle}>Entry checklist</Text>
            </View>
            <View style={styles.list}>
              {guidelines.map((item) => (
                <View key={item.text} style={styles.listItem}>
                  <View style={styles.listIconWrap}>
                    {renderIcon(
                      item.icon,
                      moderateScale(16),
                      colors.textSecondary,
                    )}
                  </View>
                  <Text style={styles.listText}>{item.text}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default GuestDetails;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: colors.background,
    },
    gradient: {
      flex: 1,
    },
    headerWrap: {
      paddingHorizontal: horizontalScale(22),
    },
    content: {
      paddingHorizontal: horizontalScale(22),
      paddingTop: 0,
      paddingBottom: verticalScale(40),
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
    summaryCard: {
      marginTop: verticalScale(6),
    },
    cardTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: horizontalScale(8),
    },
    cardEyebrow: {
      fontSize: moderateScale(10),
      color: colors.textMuted,
      letterSpacing: 2.4,
      textTransform: "uppercase",
    },
    summaryTitle: {
      marginTop: verticalScale(10),
      fontSize: moderateScale(22),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    subtitleRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: verticalScale(6),
      gap: horizontalScale(6),
    },
    summarySubtitle: {
      fontSize: moderateScale(13),
      color: colors.textSecondary,
    },
    infoRow: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    infoLabelRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: horizontalScale(6),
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
    sectionCard: {
      marginTop: verticalScale(16),
    },
    summaryDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginTop: verticalScale(14),
      opacity: 0.4,
    },
    cardTitle: {
      fontSize: moderateScale(14),
      color: colors.textPrimary,
      fontWeight: "700",
    },

    /* ── Timeline ── */
    tabRow: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      backgroundColor: colors.surfaceSolid,
      borderRadius: moderateScale(999),
      borderWidth: 1,
      borderColor: colors.border,
      padding: moderateScale(4),
      gap: horizontalScale(8),
    },
    tabButton: {
      flex: 1,
      alignItems: "center",
      paddingVertical: verticalScale(8),
      borderRadius: moderateScale(999),
    },
    tabButtonActive: {
      backgroundColor: colors.accentPrimary,
    },
    tabText: {
      fontSize: moderateScale(11),
      color: colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 1.2,
      fontWeight: "600",
    },
    tabTextActive: {
      color: colors.textOnPrimary,
    },
    scheduleRow: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      alignItems: "center",
    },
    scheduleDot: {
      width: moderateScale(8),
      height: moderateScale(8),
      borderRadius: 999,
      backgroundColor: colors.accentWarm,
      marginRight: horizontalScale(10),
    },
    scheduleDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginTop: verticalScale(12),
      marginLeft: horizontalScale(18),
      opacity: 0.5,
    },
    scheduleTime: {
      fontSize: moderateScale(12),
      lineHeight: moderateScale(20),
      color: colors.textMuted,
      letterSpacing: 1.4,
      textTransform: "uppercase",
      minWidth: horizontalScale(70),
    },
    scheduleIconWrap: {
      width: moderateScale(28),
      height: moderateScale(28),
      borderRadius: moderateScale(8),
      backgroundColor: colors.surfaceSolid,
      alignItems: "center",
      justifyContent: "center",
      marginHorizontal: horizontalScale(8),
    },
    scheduleLabel: {
      fontSize: moderateScale(13),
      lineHeight: moderateScale(20),
      color: colors.textPrimary,
      fontWeight: "600",
      textAlign: "right",
      flex: 1,
    },

    /* ── Lists ── */
    list: {
      marginTop: verticalScale(12),
    },
    listItem: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: verticalScale(10),
    },
    listIconWrap: {
      width: moderateScale(30),
      alignItems: "center",
      justifyContent: "center",
      marginRight: horizontalScale(10),
    },
    listText: {
      flex: 1,
      fontSize: moderateScale(12),
      color: colors.textSecondary,
      lineHeight: moderateScale(18),
    },

    /* ── Chips ── */
    chipRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: verticalScale(12),
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      gap: horizontalScale(5),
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
    /* ── Landmarks ── */
    galleryRow: {
      marginTop: verticalScale(12),
      paddingRight: horizontalScale(6),
      gap: horizontalScale(12),
    },
    galleryCard: {
      width: horizontalScale(220),
      height: verticalScale(130),
      borderRadius: moderateScale(16),
      overflow: "hidden",
      borderWidth: 1,
      borderColor: colors.cardBorder,
      backgroundColor: colors.surfaceSolid,
    },
    galleryImage: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
    },
    galleryOverlay: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(10),
    },
    galleryTitle: {
      fontSize: moderateScale(12),
      color: "#FFFFFF",
      fontWeight: "700",
    },
    gallerySubtitle: {
      marginTop: verticalScale(2),
      fontSize: moderateScale(10),
      color: "rgba(255, 255, 255, 0.75)",
      textTransform: "uppercase",
      letterSpacing: 1,
    },

    /* ── Guest services ── */
    detailRow: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      alignItems: "center",
    },
    detailIconWrap: {
      width: moderateScale(36),
      height: moderateScale(36),
      borderRadius: moderateScale(12),
      backgroundColor: colors.surfaceSolid,
      alignItems: "center",
      justifyContent: "center",
      marginRight: horizontalScale(12),
    },
    detailContent: {
      flex: 1,
    },
    detailDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginTop: verticalScale(12),
      opacity: 0.4,
    },
    detailLabel: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 1.4,
      textTransform: "uppercase",
    },
    detailValue: {
      marginTop: verticalScale(2),
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "600",
    },
  });
