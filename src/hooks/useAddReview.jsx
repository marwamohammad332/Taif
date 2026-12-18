import { useMutation, useQueryClient } from '@tanstack/react-query';
import authAxiosInstance from '../api/authAxiosInstance';

export default function useAddReview() {
    const queryClient = useQueryClient();
    const addReview = async ({id, Rating, Comment}) => {
        const response = await authAxiosInstance.post(`Products/${id}/reviews`, {
            Rating,
             Comment
        })
        return response.data;
    }
     return  useMutation({
            mutationFn:addReview,
            onSuccess:()=>{
                queryClient.invalidateQueries({ queryKey:['Product']})
            }
          })
    }
