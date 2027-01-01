import { useEffect, useState } from "react";
import supabase from "../config/supabase";

export default function ProfileElements() {
  const [fetchError, setFetchError] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data, error } = await supabase.from("profiles").select();
      if (error) {
        setFetchError("Can't access the data");
        setProfile(null);
      }
      if (data) {
        setProfile(data);
        setFetchError(null);
      }
    };

    fetchProfile();
  }, []);

  return null;
}

{/*Func for taking Username from database*/}
export function UsernameProfile() {
  const [fetchError, setFetchError] = useState(null);
  const [username, setUsername] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      // 1. Check who is currently logged in
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
      console.log("Logged in user:", user, userError);

      if (!user) {
        setUsername("Not logged in");
        setFetchError(null);
        return;
      }

      // 2. Fetch the row matching this exact user ID
      const { data, error } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", user.id)
        .maybeSingle();

      console.log("Profile query result:", { data, error });

      if (error) {
        setFetchError("Can't access the data");
        setUsername(null);
      } else if (data) {
        setUsername(data.username);
        setFetchError(null);
      } else {
        setUsername("Profile row missing");
        setFetchError(null);
      }
    };

    fetchProfile();
  }, []);

  if (fetchError) return <span>{fetchError}</span>;
  return <span>{username}</span>;
}


{/*Func for taking User EXP from database*/}
export function EXPProfile() {
  const [fetchError, setFetchError] = useState(null);
  const [exp, setExp] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      // 1. Check who is currently logged in
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
      console.log("Logged in user:", user, userError);

      if (!user) {
        setExp("Not logged in");
        setFetchError(null);
        return;
      }

      // 2. Fetch the row matching this exact user ID
      const { data, error } = await supabase
        .from("pets")
        .select("exp")
        .eq("user_id", user.id)
        .maybeSingle();

      console.log("Profile query result:", { data, error });

      if (error) {
        setFetchError("Can't access the data");
        setExp(null);
      } else if (data) {
        setExp(data.exp);
        setFetchError(null);
      } else {
        setExp("Exp row missing");
        setFetchError(null);
      }
    };

    fetchProfile();
  }, []);

  if (fetchError) return <span>{fetchError}</span>;
  return <span>{exp}</span>;
}