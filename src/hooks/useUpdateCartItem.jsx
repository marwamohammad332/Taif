import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLanguageStore } from '../store/languageStore';

export default function useUpdateCartItem() {
      const queryClient = useQueryClient();
 const language = useLanguageStore((state)=>state.language);
      const updateCartItem = async({productId,count})=>{
        const response = await authAxiosInstance.patch(`/Carts/${productId}`,{count});
        return response.data;
      }
  return useMutation({
    mutationFn:updateCartItem,
    onSuccess:()=>{
        queryClient.invalidateQueries({ queryKey:['cart',language]})
    }
  })
}
