import { supabase } from "../../backend/src-/supabase";
import { useEffect, useState } from "react";


export default function ProfileElements() {
    const [fetchError, setFetchError] = useState(null)
    const [profile, setProfile] = useState(null)

    useEffect(() => {
        const fetchProfile = async () => {
            const { data, error } = await supabase
            .from("profiles")
            .select()
            if (error) {
                setFetchError("Can't access the data")
                setProfile(null)
            }
            if (data) {
                setProfile(data)
                setFetchError(null)
            }
        }

        fetchProfile()
    }, [])
}

export function UsernameProfile() {
  const [fetchError, setFetchError] = useState(null);
  const [username, setUsername] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("username")
        .limit(1)
        .single();

      if (error) {
        setFetchError("Can't access the data");
        setUsername(null);
      }
      if (data) {
        setUsername(data.username);
        setFetchError(null);
      }
    };

    fetchProfile();
  }, []);

  if (fetchError) return <p>{fetchError}</p>;
  return <span>{username}</span>;
}