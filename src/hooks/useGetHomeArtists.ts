import { useQuery } from "@tanstack/react-query"
import { getHomeArtists } from "../apis/homeApi";
import useClientCredentialToken from "./useClientCredentialToken";

const useGetHomeArtists = () => { 
  const clientCredentialToken = useClientCredentialToken()
  return useQuery({
    queryKey: ["home-artists"],
    queryFn: async () => {
      if(!clientCredentialToken){
        throw new Error("No token available. Check your internet connection.")
      }
      return getHomeArtists(clientCredentialToken);
    },
  })
}

export default useGetHomeArtists