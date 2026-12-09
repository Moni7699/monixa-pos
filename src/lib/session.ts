
import { supabase } from "./supabase";
import { getMyProfile } from "./profile";

export async function checkSession() {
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

    const allowed =
      profile?.role === "super_admin" &&
      profile?.status === "active";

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
  } catch (error) {
    return {
      authenticated: false,
      profile: null,
      error:
        error instanceof Error
          ? error.message
          : "Session verification failed.",
    };
  }
}
