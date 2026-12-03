import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance'
import { useLanguageStore } from '../store/languageStore';
import { useQuery } from '@tanstack/react-query';

export default function useProfile() {
    const language = useLanguageStore((state) => state.language);
    const getProfile = async () => {
        const response = await authAxiosInstance.get(`Profile`);
        return response.data
    }
    return useQuery({
        queryKey: ['Profile', language],
        queryFn: getProfile,
        staleTime: 1000 * 60 * 3
    })
}
