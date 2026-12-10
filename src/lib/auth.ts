
import { supabase } from "./supabase";

export async function signIn(
  email: string,
  password: string
) {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    });

  if (error) throw error;
  return data;
}

export async function signOut() {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { error } = await supabase.auth.signOut();

  if (error) throw error;
}

export async function getCurrentUser() {
  if (!supabase) return null;

  const { data, error } =
    await supabase.auth.getUser();

  if (error) throw error;
  return data.user;
}

export async function requestPasswordReset(
  email: string
) {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { error } =
    await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo:
          "https://monixa-pos.vercel.app/reset-password",
      }
    );

  if (error) throw error;
}
