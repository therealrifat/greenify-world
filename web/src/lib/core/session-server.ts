



export const authFetch = async (api: string) => {
  const token = "hello token";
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
  const token = "hello token";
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
