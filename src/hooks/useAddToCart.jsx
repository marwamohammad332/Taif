import axios from 'axios'
import React from 'react'
import {useMutation, useQueryClient} from '@tanstack/react-query';
import authAxiosInstance from '../api/authAxiosInstance';
import { useLanguageStore } from '../store/languageStore';

export default function useAddToCart() {
  const queryClient = useQueryClient();
   
    const addToCart= async(productId)=>{
        const response = await authAxiosInstance.post(`Carts`,
            {ProductId:productId ,Count:1});
        
        return response.data;
    }
  return useMutation ({
    mutationFn:addToCart,
    onSuccess:()=>{
      queryClient.invalidateQueries({ queryKey:['Cart']})
    }
    
  })
}
