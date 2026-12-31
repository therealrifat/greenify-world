import { getUserSessionServer } from "./session-server";
import { redirect } from "next/navigation";


export const getToken = async () => {
  const session = await getUserSessionServer();
  if (!session || !session.session?.token) {
    redirect("/unathorized");
  }
  return session.session.token;
};


export const authFetch = async (api: string) => {

  const token =  await getToken();
  const res = await fetch(api, {
    cache: "no-store",
    headers: {
      authorization: `Bearer ${token}`,
    },
  });
  return res;
};



export const protectedMutation = async (
  api: string,
  method: string,
  data?: unknown,
) => {
  const token = await getToken(); 
  const res = await fetch(api, {
    method: method,
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: data ? JSON.stringify(data): null
  })
  return res
};
