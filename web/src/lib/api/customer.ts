"use server"
import type { ServiceArea } from "@/lib/areas";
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
export const activeAreas = async (): Promise<ServiceArea[]> =>{
  const api = `${BASE_URL}/api/customer/active-areas`
  const res = await authFetch(api)
  return res.json()
}
export const paynow = async () =>{
  const api = `${BASE_URL}/api/customer/pay-now/`
  const res = await authFetch(api)
  return res.json()
}
export const profileInfo = async (userId:string) =>{
  const api = `${BASE_URL}/api/customer/profile/${userId}`
  const res = await authFetch(api)
  return res.json()
}
export const customerPayments = async (userId:string) =>{
  const api = `${BASE_URL}/api/customer/payment/${userId}`
  const res = await authFetch(api)
  return res.json()
}




// export const publicActiveCategory = async()=>{
//   const api = `${BASE_URL}/api/public/active/category`
//   const res = await authFetch(api)
//   return res.json()
// }

export const recycleDetails = async (userId:string) =>{
  const api = `${BASE_URL}/api/customer/recycleDetails/${userId}`
  const res = await authFetch(api)
  return res.json()
}

