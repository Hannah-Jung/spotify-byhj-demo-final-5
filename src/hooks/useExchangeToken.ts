import { useMutation, useQueryClient } from "@tanstack/react-query"
import { exchangeToken } from "../apis/authApi"
import type { ExchangeTokenResponse } from "../models/auth";

const useExchangeToken =() => { 
  const queryClient = useQueryClient()
  return useMutation<ExchangeTokenResponse, Error, {code:string, codeVerifier:string}>({
      mutationFn:({code, codeVerifier})=>exchangeToken(code, codeVerifier),
      onSuccess:(data)=>{
        localStorage.setItem('access_token', data.access_token);
        queryClient.invalidateQueries({
          queryKey: ["current-user-profile"]
        })

        const errorReturnUrl = localStorage.getItem('error_return_url');
        if (errorReturnUrl) {
          localStorage.removeItem('error_return_url');
          localStorage.removeItem('return_url');
          window.location.href = errorReturnUrl;
          return;
        }
        const returnUrl = localStorage.getItem('return_url');
        if (returnUrl && returnUrl !== '/') {
          localStorage.removeItem('return_url');
          window.location.href = returnUrl;
        } else {
          localStorage.removeItem('return_url');
          const url = new URL(window.location.href);
          url.searchParams.delete('code');
          window.history.replaceState({}, '', url.pathname + (url.search || ''));
        }
      }
    })
 }

 export default useExchangeToken