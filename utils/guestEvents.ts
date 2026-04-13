import AsyncStorage from "@react-native-async-storage/async-storage";

export type GuestEventId = "entry" | "lunch" | "dinner" | "liquour";

type ActivationTime = {
  hour: number;
  minute: number;
};

type GuestEventMeta = {
  label: string;
  opensAtLabel: string;
  description: string;
  activationTime: ActivationTime | null;
};

const LIQUOUR_COOLDOWN_KEY = "kd.guest.liquour.cooldown.until";

export const LIQUOUR_COOLDOWN_MS = 15 * 60 * 1000;

export const guestEventMeta: Record<GuestEventId, GuestEventMeta> = {
  entry: {
    label: "Entry",
    opensAtLabel: "Default active",
    description: "Show this pass at the main entry gate.",
    activationTime: null,
  },
  lunch: {
    label: "Lunch",
    opensAtLabel: "1:00 PM",
    description: "Use this pass at the lunch counter after 1:00 PM.",
    activationTime: { hour: 13, minute: 0 },
  },
  dinner: {
    label: "Dinner",
    opensAtLabel: "8:00 PM",
    description: "Use this pass at the dinner counter after 8:00 PM.",
    activationTime: { hour: 20, minute: 0 },
  },
  liquour: {
    label: "Liquour",
    opensAtLabel: "1:00 PM",
    description:
      "This pass opens with lunch and cools down for 15 minutes after each scan.",
    activationTime: { hour: 13, minute: 0 },
  },
};

export const isGuestEventId = (value: string): value is GuestEventId =>
  value in guestEventMeta;

const getActivationDate = (
  eventId: GuestEventId,
  now: Date = new Date(),
): Date | null => {
  const activationTime = guestEventMeta[eventId].activationTime;

  if (!activationTime) {
    return null;
  }

  const activationDate = new Date(now);
  activationDate.setHours(
    activationTime.hour,
    activationTime.minute,
    0,
    0,
  );

  return activationDate;
};

export const getEventCountdownMs = (
  eventId: GuestEventId,
  now: Date = new Date(),
): number => {
  const activationDate = getActivationDate(eventId, now);

  if (!activationDate) {
    return 0;
  }

  return Math.max(0, activationDate.getTime() - now.getTime());
};

export const isEventTimeActive = (
  eventId: GuestEventId,
  now: Date = new Date(),
): boolean => getEventCountdownMs(eventId, now) === 0;

export const formatCountdown = (durationMs: number): string => {
  const totalSeconds = Math.max(0, Math.ceil(durationMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }

  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
};

export const getLiquourCooldownUntil = async (): Promise<number | null> => {
  const storedCooldown = await AsyncStorage.getItem(LIQUOUR_COOLDOWN_KEY);

  if (!storedCooldown) {
    return null;
  }

  const cooldownUntil = Number(storedCooldown);

  if (!Number.isFinite(cooldownUntil)) {
    await AsyncStorage.removeItem(LIQUOUR_COOLDOWN_KEY);
    return null;
  }

  if (cooldownUntil <= Date.now()) {
    await AsyncStorage.removeItem(LIQUOUR_COOLDOWN_KEY);
    return null;
  }

  return cooldownUntil;
};

export const getLiquourCooldownRemainingMs = (
  cooldownUntil: number | null,
  nowMs: number = Date.now(),
): number => {
  if (!cooldownUntil || cooldownUntil <= nowMs) {
    return 0;
  }

  return cooldownUntil - nowMs;
};

export const startLiquourCooldown = async (
  nowMs: number = Date.now(),
): Promise<number> => {
  const cooldownUntil = nowMs + LIQUOUR_COOLDOWN_MS;
  await AsyncStorage.setItem(
    LIQUOUR_COOLDOWN_KEY,
    cooldownUntil.toString(),
  );
  return cooldownUntil;
};
