import { useQuery } from "@tanstack/react-query"
import { getHomeAlbums } from "../apis/homeApi";
import useClientCredentialToken from "./useClientCredentialToken";

const useGetHomeAlbums = () => { 
  const clientCredentialToken = useClientCredentialToken()
  return useQuery({
    queryKey: ["home-albums"],
    queryFn: async () => {
      if(!clientCredentialToken){
        throw new Error("No token available. Check your internet connection.")
      }
      return getHomeAlbums(clientCredentialToken);
    },
  })
}

export default useGetHomeAlbums