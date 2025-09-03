import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export async function signUp(
  email: string,
  username: string,
  password: string
) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, username, password }),
  });
  const data = await res.json();
  return data;
}

export async function Login(email: string, password: string) {
  try {
    const supabase = createClientComponentClient();
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    if (data.session) {
      await supabase.auth.setSession(data.session);
    }

    return data;
  } catch (error) {
    throw error;
  }
}

export async function Logout() {
  const supabase = createClientComponentClient();
  await supabase.auth.signOut();
  const res = await fetch("/api/auth/logout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json();
}
