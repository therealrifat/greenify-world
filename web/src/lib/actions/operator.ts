"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";


export const createOperator = async (data: {
  name: string;
  email: string;
  phone: string;
  password: string;
}) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || session.user.role !== "admin") {
    throw new Error("Unauthorized");
  }

  const result = await auth.api.createUser({
    body: {
      name: data.name,
      email: data.email,
      password: data.password,
      role: "operator" as "user",
      data: {
        phone: data.phone,
      },
    },
    headers: await headers(),
  });

  return result;
};



