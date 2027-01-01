import supabase from "./supabase";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState(null);
  const [exp, setExp] = useState(0);
  const [petName, setPetName] = useState("MyPet");
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  async function loadUserData(currentUser) {
    if (!currentUser) {
      setUsername(null);
      setExp(0);
      setPetName("MyPet");
      setStreak(0);
      setLoading(false);
      return;
    }

    const [profileRes, petRes, streakRes] = await Promise.all([
      supabase
        .from("profiles")
        .select("username")
        .eq("id", currentUser.id)
        .maybeSingle(),
      supabase
        .from("pets")
        .select("exp, name")
        .eq("user_id", currentUser.id)
        .maybeSingle(),
      supabase
        .from("streak")
        .select("current_streak")
        .eq("user_id", currentUser.id)
        .maybeSingle(),
    ]);

    setUsername(profileRes.data?.username ?? "Guest");
    setExp(petRes.data?.exp ?? 0);
    setPetName(petRes.data?.name ?? "MyPet");
    setStreak(streakRes.data?.current_streak ?? 0);
    setLoading(false);
  }

  useEffect(() => {
    // Check the current session when the app loads
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      loadUserData(currentUser);
    });

    // Listen for login / logout changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      loadUserData(currentUser);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        username,
        setUsername,
        exp,
        setExp,
        petName,
        setPetName,
        streak,
        setStreak,
        loading,
        refreshUserData: () => loadUserData(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}