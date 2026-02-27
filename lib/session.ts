import { cookies } from "next/headers";

export type SessionUser = {
  nick: string;
  vibe: string;
};

const COOKIE = "petorkut_session_v01";

export function getUser(): SessionUser | null {
  const c = cookies().get(COOKIE)?.value;
  if (!c) return null;
  try {
    const obj = JSON.parse(decodeURIComponent(c));
    if (!obj?.nick) return null;
    return { nick: String(obj.nick), vibe: String(obj.vibe ?? "") };
  } catch {
    return null;
  }
}

export function setUser(user: SessionUser) {
  cookies().set(COOKIE, encodeURIComponent(JSON.stringify(user)), {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export function clearUser() {
  cookies().set(COOKIE, "", { path: "/", maxAge: 0 });
}
