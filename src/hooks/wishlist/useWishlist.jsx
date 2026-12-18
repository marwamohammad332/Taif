import React from 'react'
import { useLanguageStore } from '../../store/languageStore';
import { useQuery } from '@tanstack/react-query';
import authAxiosInstance from '../../api/authAxiosInstance';

export default function useWishlist() {

 const language = useLanguageStore((state)=>state.language);
    const getWishlist = async () => {
        const response = await authAxiosInstance.get(`Wishlist`);
       console.log(response.data.response.items);
        return response.data.response.items;
    }
    return useQuery({
        queryKey: ['Wishlist',language],
        queryFn: getWishlist,
        staleTime: 1000 * 60 * 3

    })
}
