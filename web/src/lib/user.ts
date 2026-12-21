import { headers } from "next/headers";
import { auth } from "./auth";


export type SessionUserLike = {
  id?: string | null;
  name?: string | null;
  email?: string | null;
  role?: string | null;
};

export type SessionLike =
  | {
      user?: SessionUserLike | null;
    }
  | null
  | undefined;

export type UserInfo = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export function getUserInfo(session: SessionLike): UserInfo {
  const user = session?.user;

  return {
    id: user?.id ?? "",
    name: user?.name ?? "",
    email: user?.email ?? "",
    role: user?.role ?? "",
  };
}

export function getUserId(session: SessionLike) {
  return getUserInfo(session).id;
}

export function getUserRole(session: SessionLike) {
  return getUserInfo(session).role;
}

export async function getLoggedInUserId() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return getUserId(session);
}

