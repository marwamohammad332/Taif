import React from 'react'
import axiosInstance from '../api/axiosInstance';
import { useLanguageStore } from '../store/languageStore';
import { useQuery } from '@tanstack/react-query'

export default function useProductsByCategory(id) {
    const language = useLanguageStore((state) => state.language);
    const getProductsByCategory = async (id) => {
        const response = await axiosInstance.get(`Products/category/${id}`)
        console.log(response.data);
        return response.data.response;
    }
    return useQuery({

        queryKey: ['ProductsByCategory', id, language],
        queryFn: () => getProductsByCategory(id),
        staleTime: 1000 * 60 * 3
    })
}