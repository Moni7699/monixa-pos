
import { supabase } from "./supabase";
import { getMyProfile, type AdminProfile } from "./profile";

interface SessionResult {
  authenticated: boolean;
  profile: AdminProfile | null;
  error: string | null;
}

export async function checkSession(): Promise<SessionResult> {
  if (!supabase) {
    return {
      authenticated: false,
      profile: null,
      error: "Supabase is not configured.",
    };
  }

  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) throw error;

    if (!session) {
      return {
        authenticated: false,
        profile: null,
        error: null,
      };
    }

    const profile = await getMyProfile();

    if (!profile) {
      await supabase.auth.signOut();

      return {
        authenticated: false,
        profile: null,
        error: "Admin profile not found.",
      };
    }

    const allowed =
      profile.role === "super_admin" &&
      profile.status === "active";

    if (!allowed) {
      await supabase.auth.signOut();

      return {
        authenticated: false,
        profile: null,
        error: "Super Admin access denied.",
      };
    }

    return {
      authenticated: true,
      profile,
      error: null,
    };
  } catch (err) {
    return {
      authenticated: false,
      profile: null,
      error:
        err instanceof Error
          ? err.message
          : "Session verification failed.",
    };
  }
}
