import { useQuery } from "@tanstack/react-query"
import { getHomeAudiobooks } from "../apis/homeApi";
import useClientCredentialToken from "./useClientCredentialToken";

const useGetHomeAudiobooks = () => { 
  const clientCredentialToken = useClientCredentialToken()
  return useQuery({
    queryKey: ["home-audiobooks"],
    queryFn: async () => {
      if(!clientCredentialToken){
        throw new Error("No token available. Check your internet connection.")
      }
      return getHomeAudiobooks(clientCredentialToken);
    },
  })
}

export default useGetHomeAudiobooks