import { useQuery } from "@tanstack/react-query"
import { getHomePlaylists } from "../apis/homeApi";
import useClientCredentialToken from "./useClientCredentialToken";

const useGetHomePlaylists = () => { 
  const clientCredentialToken = useClientCredentialToken()
  return useQuery({
    queryKey: ["home-playlists"],
    queryFn: async () => {
      if(!clientCredentialToken){
        throw new Error("No token available. Check your internet connection.")
      }
      return getHomePlaylists(clientCredentialToken);
    },
  })
}

export default useGetHomePlaylists