import { supabase } from "./supabase";
import { getCurrentUser } from "./auth";

export async function getMyProfile() {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, status")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function isActiveSuperAdmin() {
  const profile = await getMyProfile();

  return (
    profile?.role === "super_admin" &&
    profile?.status === "active"
  );
}
