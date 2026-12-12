import React from 'react'
import { useLanguageStore } from '../store/languageStore';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';

export default function useNewArrivals() {
  const language = useLanguageStore((state)=>state.language);
  const getNewArrivals = async ()=>{
  const response =  await axiosInstance.get(`Home`)
   
      return response.data.response.newArrivals;
      
  } 
  return useQuery ({
   
   queryKey: ['NewArrivals',language],
    queryFn: getNewArrivals,
    staleTime: 1000* 60 *3
   
})
}
