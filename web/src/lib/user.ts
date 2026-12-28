import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { getDashboardHref, isAppRole, type AppRole } from "./dashboard";

const getServerSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);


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
  const session = await getServerSession();
  return getUserId(session);
}

export async function getServerUserRole(): Promise<AppRole | null> {
  const session = await getServerSession();
  if (!getUserId(session)) return null;

  const role = getUserRole(session).toLowerCase();
  return isAppRole(role) ? role : "customer";
}

export async function requireSession() {
  if (!(await getLoggedInUserId())) {
    redirect("/login");
  }
}

export async function requireDashboardRole(allowedRole: AppRole) {
  const role = await getServerUserRole();
  if (!role) {
    redirect("/login");
  }

  if (role !== allowedRole) {
    redirect(getDashboardHref(role));
  }
}

