import AsyncStorage from "@react-native-async-storage/async-storage";

export type AuthRole = "guest" | "volunteer";

const AUTH_ROLE_KEY = "kd.auth.role";

export const getStoredRole = async (): Promise<AuthRole | null> => {
  const storedRole = await AsyncStorage.getItem(AUTH_ROLE_KEY);
  if (storedRole === "guest" || storedRole === "volunteer") {
    return storedRole;
  }
  return null;
};

export const setStoredRole = async (role: AuthRole): Promise<void> =>
  AsyncStorage.setItem(AUTH_ROLE_KEY, role);

export const clearStoredRole = async (): Promise<void> =>
  AsyncStorage.removeItem(AUTH_ROLE_KEY);
