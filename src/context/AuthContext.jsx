import { useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import AuthContext from "./authContext.js";
import { removeStorage } from "../utils/storage.js";

const AUTH_STORAGE_KEY = "vayora:demo-user";

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage(AUTH_STORAGE_KEY, null);

  const signIn = useCallback(
    ({ email, name, role = "traveler" }) => {
      const demoUser = {
        email,
        name: name || email?.split("@")[0] || "Vayora guest",
        role,
      };
      setUser(demoUser);
      return demoUser;
    },
    [setUser],
  );

  const signOut = useCallback(() => {
    setUser(null);
    removeStorage(AUTH_STORAGE_KEY);
  }, [setUser]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      signIn,
      signOut,
    }),
    [user, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
