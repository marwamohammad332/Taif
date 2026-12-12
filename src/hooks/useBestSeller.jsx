import React from 'react'
import { useLanguageStore } from '../store/languageStore';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';

export default function useBestSeller() {
  const language = useLanguageStore((state)=>state.language);
  const getBestSeller = async ()=>{
  const response =  await axiosInstance.get(`Home`)
   
      return response.data.response.bestSellers;
      
  } 
  return useQuery ({
   
   queryKey: ['BestSeller',language],
    queryFn: getBestSeller,
    staleTime: 1000* 60 *3
   
})
}
