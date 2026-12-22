"use server"
import type { Category } from "@/lib/categories";
import { authFetch } from "../core/session-server";


const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;


export const getMyRequestPickup = async (userId: string) => {
  
  const api = `${BASE_URL}/api/customer/request-pickup/${userId}`;
  const res = await authFetch(api);
  return res.json();
};



export const requestPickupDetails = async (reqId: string)=>{
  const api = `${BASE_URL}/api/customer/request-pickup/details/${reqId}`;
  const  res = await authFetch(api)
  return res.json()
}


export const activeCategory = async (): Promise<Category[]> =>{
  const api = `${BASE_URL}/api/customer/active-categories`
  const res = await authFetch(api)
  return res.json()
}
export const activeAreas = async (): Promise<Category[]> =>{
  const api = `${BASE_URL}/api/customer/active-areas`
  const res = await authFetch(api)
  return res.json()
}