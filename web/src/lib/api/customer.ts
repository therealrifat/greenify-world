"use server"
import { authFetch } from "../core/session-server";


const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;


export const getMyRequestPickup = async (userId: string) => {
  
  const api = `${BASE_URL}/api/customer/request-pickup/${userId}`;
  const res = await authFetch(api);
  return res.json();
};



export const requestPickupDetails = async (reqId)=>{
  const api = `${BASE_URL}/api/customer/request-pickup/details/${reqId}`;
  // http://localhost:5000/api/customer/request-pickup/details/6b2800a3e38932ef5a8cfd27
  const  res = await authFetch(api)
  return res.json()
}