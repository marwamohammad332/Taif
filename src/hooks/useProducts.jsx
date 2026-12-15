import { useQuery, keepPreviousData } from '@tanstack/react-query';
import getProducts from '../services/getProducts.service';
import { useLanguageStore } from '../store/languageStore';

export default function useProducts(params = {}) {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ['Products', language, params],
    queryFn: () => getProducts(params),
    staleTime: 1000 * 60 * 3,
    placeholderData: keepPreviousData,
  });
}