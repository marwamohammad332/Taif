import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../../api/authAxiosInstance';

export default function useToggleWishlist() {
    const queryClient = useQueryClient();
    const getToggleWishlist = async (id) => {
        const response = await authAxiosInstance.post(`Wishlist/toggle/${id}`);
       console.log(response.data);
        return response.data;
    }
  return useMutation({
    mutationFn:getToggleWishlist,
      onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Wishlist'] });
      queryClient.invalidateQueries({ queryKey: ['Products'] });
      queryClient.invalidateQueries({ queryKey: ['Product'] });
    },
  })
}
