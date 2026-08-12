import {QueryClient, useMutation} from "@tanstack/react-query";
import { AxiosInstance } from "./AxiosInstance";


const queryClient = new QueryClient()

export const useRegister = ()=> {
    return useMutation({
        mutationFn: async (data)=>{
            const  response = await AxiosInstance.post("users/register",data)
            return response.data;
        },

    })
};


export const useLogin = ()=>{
   return useMutation({
        mutationFn: async (data)=>{
            const response = await AxiosInstance.post("users/login", data)

            return response.data;
        }
    })
}



