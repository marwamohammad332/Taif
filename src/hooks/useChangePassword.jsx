import React from 'react'
import { useLanguageStore } from '../store/languageStore';
import authAxiosInstance from '../api/authAxiosInstance';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useChangePassword() {
    return useMutation({
    mutationFn: async ({ currentPassword, newPassword, confirmNewPassword }) => { // 🔴 تغيير: بيستقبل كائن واحد
      const { data } = await authAxiosInstance.patch('Profile/change-password', {
        CurrentPassword: currentPassword,
        NewPassword: newPassword,
        ConfirmNewPassword: confirmNewPassword,
      });
      return data;
    },
  });
 
}
