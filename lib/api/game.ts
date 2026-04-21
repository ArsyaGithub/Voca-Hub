import { useAxiosWithAuth } from "@/lib/axios";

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


export function Getgame() {
  const axios = useAxiosWithAuth();

  const getGames = async () => {
    const res = await axios.get("/api/games");
    return res.data.data.entries;
  };

  return { getGames };
}