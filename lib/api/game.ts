import axiosInstance, { useAxiosWithAuth } from "@/lib/axios";

export function useGamesApi() {
  const axios = useAxiosWithAuth();

  const uploadGame = async (data: FormData) => {
    return axios.post("/api/games/upload", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  };

  return {
    uploadGame,
  };
}

export function useGamesApiPublic() {
  const getGames = async () => {
    const res = await axiosInstance.get("/games");
    return res.data.data.entries;
  };

  return { getGames };
}

export function getDificult() {
  const getDificult = async () => {
    const res = await axiosInstance.get("/difficulties");
    return res.data.data.entries;
  };

  return { getDificult };
}
export function getCategories() {
  const getCategories = async () => {
    const res = await axiosInstance.get("/categories");
    return res.data.data.entries;
  };

  return { getCategories };
}