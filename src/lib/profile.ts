
import { supabase } from "./supabase";

export interface AdminProfile {
  id: string;
  full_name: string | null;
  email: string;
  role: string;
  status: string;
}

export async function getMyProfile(): Promise<AdminProfile | null> {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError) throw userError;

  const user = userData.user;

  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, status")
    .eq("id", user.id)
    .maybeSingle();

  if (error) throw error;

  return data as AdminProfile | null;
}

export async function isActiveSuperAdmin(): Promise<boolean> {
  const profile = await getMyProfile();

  return (
    profile?.role === "super_admin" &&
    profile?.status === "active"
  );
}
