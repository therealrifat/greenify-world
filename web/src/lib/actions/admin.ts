import { protectedMutation } from "../core/session-server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const addCategories = async (category: unknown)=>{
    const api = `${BASE_URL}/api/admin/categories`
   const res = await protectedMutation(api, "POST", category)
   return res.json()
}