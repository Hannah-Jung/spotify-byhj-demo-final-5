import { useQuery } from "@tanstack/react-query"
import { getHomeEpisodes } from "../apis/homeApi";
import useClientCredentialToken from "./useClientCredentialToken";

const useGetHomeEpisodes = () => { 
  const clientCredentialToken = useClientCredentialToken()
  return useQuery({
    queryKey: ["home-episodes"],
    queryFn: async () => {
      if(!clientCredentialToken){
        throw new Error("No token available. Check your internet connection.")
      }
      return getHomeEpisodes(clientCredentialToken);
    },
  })
}

export default useGetHomeEpisodes