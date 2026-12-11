import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { data } from 'react-router';
import { useLanguageStore } from '../store/languageStore';
import axiosInstance from '../api/axiosInstance';

export default function useDeals() {

const language = useLanguageStore((state)=>state.language);
  const getDeals = async ()=>{
  const response =  await axiosInstance.get(`Home`)
   
      return response.data.response.deals;
      
  } 
  return useQuery ({
   
   queryKey: ['Deals',language],
    queryFn: getDeals,
    staleTime: 1000* 60 *3
   
})
}
