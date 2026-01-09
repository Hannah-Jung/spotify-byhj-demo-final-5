import { useQuery } from "@tanstack/react-query"
import { getHomeShows } from "../apis/homeApi";
import useClientCredentialToken from "./useClientCredentialToken";

const useGetHomeShows = () => { 
  const clientCredentialToken = useClientCredentialToken()
  return useQuery({
    queryKey: ["home-shows"],
    queryFn: async () => {
      if(!clientCredentialToken){
        throw new Error("No token available. Check your internet connection.")
      }
      return getHomeShows(clientCredentialToken);
    },
  })
}

export default useGetHomeShows