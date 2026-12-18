import { useMutation, useQueryClient } from '@tanstack/react-query';
import authAxiosInstance from '../../api/authAxiosInstance';

export default function useClearWishlist() {
 const queryClient = useQueryClient();
    const getClearWishlist = async () => {
        const response = await authAxiosInstance.delete(`Wishlist/clear`);
       console.log(response.data);
        return response.data;
    }
  return useMutation({
    mutationFn:getClearWishlist,
      onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Wishlist'] });
      queryClient.invalidateQueries({ queryKey: ['Products'] });
      queryClient.invalidateQueries({ queryKey: ['Product'] });
    },
  })
}
