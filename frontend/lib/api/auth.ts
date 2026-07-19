import { LoginPayload, SignupPayload, AuthUser } from "@/types/auth";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error?.message ?? "認証に失敗しました。");
  }

  return res.json();
}

export function login(payload: LoginPayload): Promise<AuthUser> {
  return postJson<AuthUser>("/api/auth/login", payload);
}

export function signup(payload: SignupPayload): Promise<AuthUser> {
  return postJson<AuthUser>("/api/auth/signup", payload);
}
