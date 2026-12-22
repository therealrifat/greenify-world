import { Category } from "../categories";
import { protectedMutation } from "../core/session-server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const addCategories = async (category: unknown) => {
  const api = `${BASE_URL}/api/admin/categories`;
  const res = await protectedMutation(api, "POST", category);
  return res.json();
};

export const updateCategory = async (id: string, updateData: Category) => {
  const api = `${BASE_URL}/api/admin/category/${id}`;
  const res = await protectedMutation(api, "PATCH", updateData);
  return res.json();
};

export const deleteCategory = async (id: string) => {
  const api = `${BASE_URL}/api/admin/category/${id}`;
  const res = await protectedMutation(api, "DELETE");
  return res.json();
};
export const deleteServiceArea = async (id: string) => {
  const api = `${BASE_URL}/api/admin/service-area/${id}`;

  const res = await protectedMutation(api, "DELETE");
  return res.json();
};
