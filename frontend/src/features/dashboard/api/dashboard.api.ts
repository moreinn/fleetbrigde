import axios from "@/lib/axios";

export async function getDashboard(role: string) {
  const endpoint = `/dashboard/${role.toLowerCase()}`;

  const response = await axios.get(endpoint);

  return response.data.data;
}