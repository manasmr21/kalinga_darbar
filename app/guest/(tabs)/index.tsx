import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  ImageSourcePropType,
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
  formatCountdown,
  getEventCountdownMs,
  getLiquourCooldownRemainingMs,
  getLiquourCooldownUntil,
  GuestEventId,
  guestEventMeta,
} from "../../../utils/guestEvents";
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

const guest = {
  name: "Subham Dash",
  id: "KD-1042",
  status: "Verified",
  checkInTime: "6:33 PM",
};

const { width: SCREEN_WIDTH } = Dimensions.get("window");

type CarouselImage = {
  id: string;
  title: string;
  image: string | ImageSourcePropType;
};

const carouselImages: CarouselImage[] = [
  {
    id: "0",
    title: "Kalinga Darbar",
    image: require("../../../assets/images/logo-bg.jpg"),
  },
  {
    id: "1",
    title: "Puri Jagannath Temple",
    image:
      "https://images.unsplash.com/photo-1629723248038-8b3bc1ecce29?q=80&w=735&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "Konark Sun Temple",
    image:
      "https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Chilika Lake",
    image:
      "https://images.unsplash.com/photo-1618843808465-befb4ad4a183?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Dhauli Shanti Stupa",
    image:
      "https://images.unsplash.com/photo-1709534725617-d165a86963a9?q=80&w=687&auto=format&fit=crop",
  },
];

const CAROUSEL_WIDTH = horizontalScale(320);
const CAROUSEL_HEIGHT = verticalScale(250);

const OFFER_CARD_WIDTH = horizontalScale(260);
const OFFER_GAP = horizontalScale(16);

const offers = [
  {
    id: "odisha",
    title: "Odisha post-event escape",
    subtitle: "3-day guided coastal trip",
    price: "INR 14,500",
    duration: "3 days",
    badgeIcon: { set: "ion", name: "star" } as IconDef,
    badgeLabel: "Top pick",
    details: "Puri → Konark → Bhubaneswar",
    gradient: ["#2A1F12", "#C9A24A"],
  },
  {
    id: "liquor",
    title: "Liquor package",
    subtitle: "Free liquor throughout the event",
    price: "INR 5,000",
    duration: "All days",
    badgeIcon: { set: "ion", name: "flame" } as IconDef,
    badgeLabel: "Limited",
    details: "Premium lounge access included",
    gradient: ["#1D1914", "#D5B15C"],
  },
  {
    id: "heritage",
    title: "Post-event heritage dinner",
    subtitle: "Chef-hosted city night",
    price: "INR 3,900",
    duration: "1 night",
    badgeIcon: { set: "ion", name: "diamond" } as IconDef,
    badgeLabel: "Popular",
    details: "Old town walk and tasting",
    gradient: ["#241A10", "#B88E3D"],
  },
];

const quickCards: {
  icon: IconDef;
  title: string;
  value: string;
  accent: string;
}[] = [
  {
    icon: { set: "ion", name: "people" },
    title: "Companion",
    value: "Rajesh Das",
    accent: "#C9A24A",
  },
  {
    icon: { set: "ion", name: "bed" },
    title: "Room",
    value: "Suite 204",
    accent: "#A67C52",
  },
  {
    icon: { set: "ion", name: "shirt" },
    title: "Dress Code",
    value: "Formal",
    accent: "#8B7355",
  },
  {
    icon: { set: "ion", name: "car" },
    title: "Transport",
    value: "Arranged",
    accent: "#B88E3D",
  },
  {
    icon: { set: "ion", name: "restaurant" },
    title: "Meal Pref",
    value: "Vegetarian",
    accent: "#D5B15C",
  },
];

const QUICK_CARD_WIDTH = horizontalScale(120);
const QUICK_CARD_GAP = horizontalScale(10);

const eventIcons: Record<GuestEventId, IconDef> = {
  entry: { set: "ion", name: "qr-code" },
  lunch: { set: "ion", name: "restaurant" },
  dinner: { set: "ion", name: "restaurant-outline" },
  liquour: { set: "ion", name: "wine" },
};

const todayEvents: {
  id: GuestEventId;
  icon: IconDef;
  label: string;
  opensAtLabel: string;
}[] = (["entry", "lunch", "dinner", "liquour"] as const).map((eventId) => ({
  id: eventId,
  icon: eventIcons[eventId],
  label: guestEventMeta[eventId].label,
  opensAtLabel: guestEventMeta[eventId].opensAtLabel,
}));

const getEventCardState = (
  eventId: GuestEventId,
  nowMs: number,
  liquourCooldownUntil: number | null,
) => {
  const countdownMs = getEventCountdownMs(eventId, new Date(nowMs));
  const liquourCooldownMs =
    eventId === "liquour"
      ? getLiquourCooldownRemainingMs(liquourCooldownUntil, nowMs)
      : 0;

  if (liquourCooldownMs > 0) {
    return {
      isActive: false,
      badgeLabel: "Cooldown",
      detailLabel: `Ready in ${formatCountdown(liquourCooldownMs)}`,
      tone: "cooldown" as const,
    };
  }

  if (countdownMs > 0) {
    return {
      isActive: false,
      badgeLabel: "Locked",
      detailLabel: `Starts in ${formatCountdown(countdownMs)}`,
      tone: "locked" as const,
    };
  }

  return {
    isActive: true,
    badgeLabel: "Active",
    detailLabel: "Click to get scanned",
    tone: "active" as const,
  };
};

const GuestHome = () => {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();
  const isFocused = useIsFocused();

  const carouselRef = useRef<FlatList>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [liquourCooldownUntil, setLiquourCooldownUntil] = useState<
    number | null
  >(null);
  const activeDotOpacity = useRef(new Animated.Value(1)).current;
  const activeDotAnimation = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    let timer = setInterval(() => {
      setCarouselIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % carouselImages.length;
        carouselRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
        return nextIndex;
      });
    }, 7000);

    return () => clearInterval(timer);
  }, []);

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
    }, 1000);

    return () => clearInterval(interval);
  }, [isFocused]);

  useEffect(() => {
    activeDotAnimation.current?.stop();

    if (!isFocused) {
      activeDotOpacity.setValue(1);
      return;
    }

    activeDotAnimation.current = Animated.loop(
      Animated.sequence([
        Animated.timing(activeDotOpacity, {
          toValue: 0.28,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(activeDotOpacity, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    );

    activeDotAnimation.current.start();

    return () => {
      activeDotAnimation.current?.stop();
      activeDotOpacity.setValue(1);
    };
  }, [activeDotOpacity, isFocused]);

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
        <View pointerEvents="none" style={styles.orbWarm} />
        <View pointerEvents="none" style={styles.orbCool} />
        <AppHeader
          containerStyle={styles.headerWrap}
          overline="Welcome"
          title={guest.name}
          subtitle={`${guest.status} • ID ${guest.id}`}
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
          {/* ── Image Carousel ── */}
          <View style={styles.carouselContainer}>
            <FlatList
              ref={carouselRef}
              data={carouselImages}
              keyExtractor={(item) => item.id}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(e) => {
                const newIdx = Math.round(
                  e.nativeEvent.contentOffset.x /
                    e.nativeEvent.layoutMeasurement.width,
                );
                setCarouselIndex(newIdx);
              }}
              renderItem={({ item }) => (
                <View style={styles.carouselSlide}>
                  <Image
                    source={
                      typeof item.image === "string"
                        ? { uri: item.image }
                        : item.image
                    }
                    style={styles.carouselImage}
                  />
                  <LinearGradient
                    colors={["transparent", "rgba(0,0,0,0.8)"]}
                    style={styles.carouselTextGradient}
                  >
                    <Text style={styles.carouselTitle}>{item.title}</Text>
                  </LinearGradient>
                </View>
              )}
            />
            <View style={styles.carouselPagination}>
              {carouselImages.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.paginationDot,
                    i === carouselIndex && styles.paginationDotActive,
                  ]}
                />
              ))}
            </View>
          </View>

          {/* <View
            style={[styles.sectionTitleRow, { marginTop: verticalScale(8) }]}
          >
            <Ionicons
              name="gift"
              size={moderateScale(16)}
              color={colors.accentWarm}
            />
            <Text style={styles.sectionTitle}>Offers</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.offerRow}
            snapToInterval={OFFER_CARD_WIDTH + OFFER_GAP}
            decelerationRate="fast"
          >
            {offers.map((offer) => (
              <View key={offer.id} style={styles.offerCard}>
                <LinearGradient
                  colors={offer.gradient}
                  style={styles.offerGradient}
                />
                <View style={styles.offerBadge}>
                  {offer.badgeIcon.set === "ion" ? (
                    <Ionicons
                      name={offer.badgeIcon.name}
                      size={moderateScale(10)}
                      color={colors.textSecondary}
                      style={{ marginRight: horizontalScale(4) }}
                    />
                  ) : (
                    <MaterialCommunityIcons
                      name={offer.badgeIcon.name}
                      size={moderateScale(10)}
                      color={colors.textSecondary}
                      style={{ marginRight: horizontalScale(4) }}
                    />
                  )}
                  <Text style={styles.offerBadgeText}>{offer.badgeLabel}</Text>
                </View>
                <Text style={styles.offerTitle}>{offer.title}</Text>
                <Text style={styles.offerSubtitle}>{offer.subtitle}</Text>
                <Text style={styles.offerMeta}>{offer.details}</Text>
                <View style={styles.offerFooter}>
                  <Text style={styles.offerPrice}>{offer.price}</Text>
                  <View style={styles.offerPill}>
                    <Text style={styles.offerPillText}>{offer.duration}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView> */}

          <View style={[styles.card, styles.sectionCard]}>
            <View style={styles.cardTitleRow}>
              <View style={styles.cardTitleRow}>
                <Ionicons
                  name="calendar"
                  size={moderateScale(16)}
                  color={colors.accentWarm}
                />
                <Text style={styles.cardTitle}>Today&apos;s events</Text>
              </View>
              <Text style={styles.cardTitle}>
                Date:{" "}
                {new Date()
                  .toLocaleDateString("en-IN", {
                    timeZone: "Asia/Kolkata",
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })
                  .replace(/\//g, "-")}
              </Text>
            </View>
            {todayEvents.map((slot, idx) => (
              <View key={slot.id}>
                {(() => {
                  const eventState = getEventCardState(
                    slot.id,
                    nowMs,
                    liquourCooldownUntil,
                  );

                  return (
                    <TouchableOpacity
                      style={[
                        styles.scheduleCard,
                        idx === 0
                          ? styles.scheduleCardFirst
                          : styles.scheduleCardSpacing,
                        eventState.isActive && styles.scheduleCardActive,
                        !eventState.isActive && styles.scheduleCardDisabled,
                      ]}
                      onPress={() =>
                        router.push({
                          pathname: "/guest/scan",
                          params: { eventId: slot.id },
                        })
                      }
                      disabled={!eventState.isActive}
                      activeOpacity={eventState.isActive ? 0.86 : 1}
                    >
                      {eventState.isActive ? (
                        <Animated.View
                          style={[
                            styles.scheduleDot,
                            { opacity: activeDotOpacity },
                          ]}
                        />
                      ) : (
                        <View
                          style={[
                            styles.scheduleDot,
                            styles.scheduleDotDisabled,
                          ]}
                        />
                      )}
                      <View
                        style={[
                          styles.scheduleIconWrap,
                          !eventState.isActive &&
                            styles.scheduleIconWrapDisabled,
                        ]}
                      >
                        {slot.icon.set === "ion" ? (
                          <Ionicons
                            name={slot.icon.name}
                            size={moderateScale(14)}
                            color={
                              eventState.isActive
                                ? colors.textSecondary
                                : colors.textMuted
                            }
                          />
                        ) : (
                          <MaterialCommunityIcons
                            name={slot.icon.name}
                            size={moderateScale(14)}
                            color={
                              eventState.isActive
                                ? colors.textSecondary
                                : colors.textMuted
                            }
                          />
                        )}
                      </View>
                      <View style={styles.scheduleContent}>
                        <View style={styles.scheduleTopRow}>
                          <Text
                            style={[
                              styles.scheduleLabel,
                              !eventState.isActive &&
                                styles.scheduleLabelDisabled,
                            ]}
                          >
                            {slot.label}
                          </Text>
                          <Text style={styles.scheduleTime}>
                            {slot.opensAtLabel}
                          </Text>
                        </View>
                        <Text
                          style={[
                            styles.scheduleStatus,
                            eventState.tone === "active" &&
                              styles.scheduleStatusActive,
                            eventState.tone !== "active" &&
                              styles.scheduleStatusInactive,
                          ]}
                        >
                          {eventState.detailLabel}
                        </Text>
                      </View>
                      <Ionicons
                        name={
                          eventState.isActive
                            ? "chevron-forward"
                            : "lock-closed"
                        }
                        size={moderateScale(16)}
                        color={colors.textMuted}
                      />
                    </TouchableOpacity>
                  );
                })()}
              </View>
            ))}
          </View>

          {/* ── Quick‑info cards ── */}
          <View style={styles.sectionTitleRow}>
            <Ionicons
              name="sparkles"
              size={moderateScale(16)}
              color={colors.accentWarm}
            />
            <Text style={styles.sectionTitle}>Quick Info</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickRow}
            snapToInterval={QUICK_CARD_WIDTH + QUICK_CARD_GAP}
            decelerationRate="fast"
          >
            {quickCards.map((qc) => (
              <View key={qc.title} style={styles.quickCard}>
                <View
                  style={[
                    styles.quickIconWrap,
                    { backgroundColor: qc.accent + "22" },
                  ]}
                >
                  {qc.icon.set === "ion" ? (
                    <Ionicons
                      name={qc.icon.name}
                      size={moderateScale(18)}
                      color={qc.accent}
                    />
                  ) : (
                    <MaterialCommunityIcons
                      name={qc.icon.name}
                      size={moderateScale(18)}
                      color={qc.accent}
                    />
                  )}
                </View>
                <Text style={styles.quickTitle}>{qc.title}</Text>
                <Text style={styles.quickValue}>{qc.value}</Text>
              </View>
            ))}
          </ScrollView>

          <View style={[styles.card, styles.sectionCard]}>
            <View style={styles.cardTitleRow}>
              <Ionicons
                name="headset"
                size={moderateScale(16)}
                color={colors.accentWarm}
              />
              <Text style={styles.cardTitle}>Support</Text>
            </View>
            <View style={styles.supportRow}>
              <View style={styles.supportIconWrap}>
                <Ionicons
                  name="business"
                  size={moderateScale(18)}
                  color={colors.textSecondary}
                />
              </View>
              <View style={styles.supportContent}>
                <Text style={styles.supportLabel}>Help Desk</Text>
                <Text style={styles.supportValue}>Atrium Reception</Text>
              </View>
            </View>
            <View style={styles.supportDivider} />
            <View style={styles.supportRow}>
              <View style={styles.supportIconWrap}>
                <Ionicons
                  name="call"
                  size={moderateScale(18)}
                  color={colors.textSecondary}
                />
              </View>
              <View style={styles.supportContent}>
                <Text style={styles.supportLabel}>Hotline</Text>
                <Text style={styles.supportValue}>+1 555 218 7780</Text>
              </View>
            </View>
            <View style={styles.supportDivider} />
            <View style={styles.supportRow}>
              <View style={styles.supportIconWrap}>
                <Ionicons
                  name="time"
                  size={moderateScale(18)}
                  color={colors.textSecondary}
                />
              </View>
              <View style={styles.supportContent}>
                <Text style={styles.supportLabel}>Checked In</Text>
                <Text style={styles.supportValue}>{guest.checkInTime}</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default GuestHome;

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
      paddingTop: verticalScale(10),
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
    carouselContainer: {
      marginBottom: verticalScale(16),
      borderRadius: moderateScale(16),
      overflow: "hidden",
      height: CAROUSEL_HEIGHT,
      width: "100%",
    },
    carouselSlide: {
      width: SCREEN_WIDTH - horizontalScale(44), // Account for content padding
      height: CAROUSEL_HEIGHT,
      position: "relative",
    },
    carouselImage: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
      borderRadius: moderateScale(16),
    },
    carouselTextGradient: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "50%",
      justifyContent: "flex-end",
      padding: moderateScale(16),
      paddingBottom: moderateScale(24),
      borderRadius: moderateScale(16),
    },
    carouselTitle: {
      color: "#FFFFFF",
      fontSize: moderateScale(16),
      fontWeight: "700",
      letterSpacing: 0.5,
    },
    carouselPagination: {
      position: "absolute",
      bottom: moderateScale(10),
      left: 0,
      right: 0,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: horizontalScale(6),
    },
    paginationDot: {
      width: moderateScale(6),
      height: moderateScale(6),
      borderRadius: 999,
      backgroundColor: "rgba(255, 255, 255, 0.4)",
    },
    paginationDotActive: {
      width: moderateScale(16),
      backgroundColor: "#FFFFFF",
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
    sectionTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: verticalScale(14),
      marginBottom: verticalScale(12),
      gap: horizontalScale(8),
    },
    sectionTitle: {
      fontSize: moderateScale(14),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    offerRow: {
      paddingRight: horizontalScale(6),
    },
    offerCard: {
      width: OFFER_CARD_WIDTH,
      marginRight: OFFER_GAP,
      borderRadius: moderateScale(20),
      padding: moderateScale(16),
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.cardBorder,
      shadowColor: colors.shadow,
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 10 },
      elevation: 8,
      overflow: "hidden",
    },
    offerGradient: {
      ...StyleSheet.absoluteFillObject,
      opacity: 0.18,
    },
    offerBadge: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      paddingHorizontal: horizontalScale(10),
      paddingVertical: verticalScale(4),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentSoft,
      borderWidth: 1,
      borderColor: colors.border,
    },
    offerBadgeText: {
      fontSize: moderateScale(10),
      color: colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 1.2,
      fontWeight: "600",
    },
    offerTitle: {
      marginTop: verticalScale(12),
      fontSize: moderateScale(16),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    offerSubtitle: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(12),
      color: colors.textSecondary,
    },
    offerMeta: {
      marginTop: verticalScale(8),
      fontSize: moderateScale(11),
      color: colors.textMuted,
    },
    offerFooter: {
      marginTop: verticalScale(14),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    offerPrice: {
      fontSize: moderateScale(14),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    offerPill: {
      paddingHorizontal: horizontalScale(10),
      paddingVertical: verticalScale(4),
      borderRadius: moderateScale(999),
      backgroundColor: colors.accentWarm,
    },
    offerPillText: {
      fontSize: moderateScale(10),
      color: colors.textOnPrimary,
      textTransform: "uppercase",
      letterSpacing: 1,
      fontWeight: "600",
    },
    sectionCard: {
      marginTop: verticalScale(8),
    },
    cardTitleRow: {
      justifyContent: "space-between",
      flexDirection: "row",
      alignItems: "center",
      gap: horizontalScale(8),
    },
    cardTitle: {
      fontSize: moderateScale(14),
      color: colors.textPrimary,
      fontWeight: "700",
    },
    scheduleCard: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(11),
      borderRadius: moderateScale(18),
      backgroundColor: colors.surfaceSolid,
      borderWidth: 1,
      borderColor: colors.border,
    },
    scheduleCardActive: {
      borderColor: "#2FBF71",
    },
    scheduleCardFirst: {
      marginTop: verticalScale(12),
    },
    scheduleCardSpacing: {
      marginTop: verticalScale(6),
    },
    scheduleCardDisabled: {
      opacity: 0.72,
    },
    scheduleDot: {
      width: moderateScale(8),
      height: moderateScale(8),
      borderRadius: 999,
      backgroundColor: colors.active,
      marginRight: horizontalScale(10),
    },
    scheduleDotDisabled: {
      backgroundColor: colors.textMuted,
    },
    scheduleTime: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 1,
      textTransform: "uppercase",
      textAlign: "right",
      marginLeft: "auto",
      flexShrink: 0,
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
    scheduleIconWrapDisabled: {
      backgroundColor: colors.backgroundAlt,
      borderWidth: 1,
      borderColor: colors.border,
    },
    scheduleContent: {
      flex: 1,
      marginRight: horizontalScale(10),
    },
    scheduleTopRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: horizontalScale(10),
    },
    scheduleLabel: {
      fontSize: moderateScale(13),
      lineHeight: moderateScale(18),
      color: colors.textPrimary,
      fontWeight: "600",
      flex: 1,
      paddingRight: horizontalScale(10),
    },
    scheduleLabelDisabled: {
      color: colors.textSecondary,
    },
    scheduleStatus: {
      marginTop: verticalScale(4),
      fontSize: moderateScale(12),
      lineHeight: moderateScale(17),
      fontWeight: "600",
    },
    scheduleStatusActive: {
      color: colors.accentWarm,
    },
    scheduleStatusInactive: {
      color: colors.textSecondary,
    },
    scheduleHint: {
      marginTop: verticalScale(2),
      fontSize: moderateScale(11),
      color: colors.textMuted,
      lineHeight: moderateScale(16),
    },
    scheduleBadge: {
      marginRight: horizontalScale(8),
      paddingHorizontal: horizontalScale(10),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(999),
      borderWidth: 1,
    },
    scheduleBadgeActive: {
      backgroundColor: colors.accentPrimary,
      borderColor: colors.accentPrimary,
    },
    scheduleBadgeLocked: {
      backgroundColor: colors.accentSoft,
      borderColor: colors.border,
    },
    scheduleBadgeCooldown: {
      backgroundColor: colors.surfaceElevated,
      borderColor: colors.accentGold,
    },
    scheduleBadgeText: {
      fontSize: moderateScale(10),
      color: colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 1,
      fontWeight: "700",
    },
    scheduleBadgeTextActive: {
      color: colors.textOnPrimary,
    },
    supportRow: {
      marginTop: verticalScale(10),
      flexDirection: "row",
      alignItems: "center",
    },
    supportIconWrap: {
      width: moderateScale(36),
      height: moderateScale(36),
      borderRadius: moderateScale(12),
      backgroundColor: colors.surfaceSolid,
      alignItems: "center",
      justifyContent: "center",
      marginRight: horizontalScale(12),
    },
    supportContent: {
      flex: 1,
    },
    supportDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginTop: verticalScale(10),
      opacity: 0.4,
    },
    supportLabel: {
      fontSize: moderateScale(11),
      color: colors.textMuted,
      letterSpacing: 1.4,
      textTransform: "uppercase",
    },
    supportValue: {
      marginTop: verticalScale(2),
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "600",
    },

    /* ── Quick‑info cards ── */
    quickRow: {
      paddingRight: horizontalScale(6),
    },
    quickCard: {
      width: QUICK_CARD_WIDTH,
      marginRight: QUICK_CARD_GAP,
      backgroundColor: colors.surfaceElevated,
      borderRadius: moderateScale(16),
      padding: moderateScale(14),
      borderWidth: 1,
      borderColor: colors.cardBorder,
      shadowColor: colors.shadow,
      shadowOpacity: 0.06,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 6 },
      elevation: 4,
    },
    quickIconWrap: {
      width: moderateScale(36),
      height: moderateScale(36),
      borderRadius: moderateScale(12),
      alignItems: "center",
      justifyContent: "center",
      marginBottom: verticalScale(8),
    },

    quickTitle: {
      fontSize: moderateScale(10),
      color: colors.textMuted,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      fontWeight: "600",
    },
    quickValue: {
      marginTop: verticalScale(2),
      fontSize: moderateScale(13),
      color: colors.textPrimary,
      fontWeight: "700",
    },
  });
