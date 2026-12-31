


const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const authFetch = async (api: string) => {
  const res = await fetch(api, {
    cache: "no-store",
  });
  return res;
};


export const publicActiveCategory = async()=>{
  const api = `${BASE_URL}/api/public/active-categories`
  const res = await authFetch(api)
  return res.json()
}

export const userNotifications = async(userId: string)=>{
  const api = `${BASE_URL}/api/public/notifications/${userId}`
  const res = await authFetch(api)
  return res.json()
}


