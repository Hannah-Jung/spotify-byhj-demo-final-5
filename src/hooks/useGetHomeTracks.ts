import { useQuery } from "@tanstack/react-query"
import { getHomeTracks } from "../apis/homeApi";
import useClientCredentialToken from "./useClientCredentialToken";

const useGetHomeTracks = () => { 
  const clientCredentialToken = useClientCredentialToken()
  return useQuery({
    queryKey: ["home-tracks"],
    queryFn: async () => {
      if(!clientCredentialToken){
        throw new Error("No token available. Check your internet connection.")
      }
      return getHomeTracks(clientCredentialToken);
    },
  })
}

export default useGetHomeTracks