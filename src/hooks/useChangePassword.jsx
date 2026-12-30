import React from 'react'
import { useLanguageStore } from '../store/languageStore';
import authAxiosInstance from '../api/authAxiosInstance';
import { useMutation} from '@tanstack/react-query';

export default function useChangePassword() {

  const getChangePassword = async ({ currentPassword, newPassword, confirmNewPassword }) => {
      const response = await authAxiosInstance.patch('Profile/change-password', {
        CurrentPassword: currentPassword,
        NewPassword: newPassword,
        ConfirmNewPassword: confirmNewPassword,
      });
      return response.data;
    }
    return  useMutation({
        mutationFn:getChangePassword,
       
      })
}
