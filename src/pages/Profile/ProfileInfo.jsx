import { Alert, Box, Button, CircularProgress, Paper, Typography } from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import useProfile from '../../hooks/useProfile';
import VerticalSplitOutlinedIcon from '@mui/icons-material/VerticalSplitOutlined';
import ProfileForm from '../../component/ProfileComponent/ProfileForm';
import DefaultDelivery from '../../component/ProfileComponent/DefaultDelivery';
import RestoreOutlinedIcon from '@mui/icons-material/RestoreOutlined';
import { toast } from 'sonner';
import ProfileChangePassword from '../../component/ProfileComponent/ProfileChangePassword';
import useChangePassword from '../../hooks/useChangePassword';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { changePasswordSchema } from '../../Validation/authSchemas';

const emptyAddress = {
  city: '',
  neighborhood: '',
  street: '',
  zone: 'westbank',
};

export default function ProfileInfo() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useProfile();
  const { mutate: changePassword, isPending: isChangingPassword } = useChangePassword();

  const initialAddress = localStorage.getItem('default_address')
    ? { ...emptyAddress, ...JSON.parse(localStorage.getItem('default_address')) }
    : null;

  const [savedAddress, setSavedAddress] = useState(initialAddress);
  const [addressForm, setAddressForm] = useState(initialAddress || emptyAddress);
  const [openAdd, setOpenAdd] = useState(false);

  const passwordForm = useForm({
    resolver: yupResolver(changePasswordSchema),
    mode: 'onChange',
    defaultValues: { currentPassword: '', newPassword: '', confirmNewPassword: '' },
  });

  const { currentPassword, newPassword, confirmNewPassword } = passwordForm.watch();
  const wantsPasswordChange = !!(currentPassword || newPassword || confirmNewPassword);
  const addressChanged = JSON.stringify(addressForm) !== JSON.stringify(savedAddress || emptyAddress);
  const changed = addressChanged || wantsPasswordChange;

  const handleSaveChanges = (e) => {
    e.preventDefault();
    if (addressChanged) {
      if (openAdd || addressForm.city || addressForm.neighborhood || addressForm.street) {
        setSavedAddress(addressForm);
        localStorage.setItem('default_address', JSON.stringify(addressForm));
      }
      setOpenAdd(false);
      toast.success(t('profile.info.toast.profileUpdated'), { position: 'top-center' });
    }
    if (wantsPasswordChange) {
      passwordForm.handleSubmit((values) => {
        changePassword(values, {
          onSuccess: () => {
            passwordForm.reset();
            toast.success(t('profile.info.toast.passwordChanged'), { position: 'top-center' });
          },
          onError: (error) => {
            toast.error(
              error?.response?.data?.message || t('profile.info.toast.passwordError'),
              { position: 'top-center' }
            );
          },
        });
      })();
    }
  };

  const handleDiscardChanges = () => {
    setAddressForm(savedAddress || emptyAddress);
    setOpenAdd(false);
    passwordForm.reset();
    toast(t('profile.info.toast.changesDiscarded'), { position: 'top-center' });
  };

  if (isPending) {return( 
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
      <CircularProgress />
    </Box>
    )}
  if (isError) return <Alert severity="error">{t('profile.info.loadError')}</Alert>;

  return (
    <Box component="form" onSubmit={handleSaveChanges} sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Paper sx={{ p: 3, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, width: { xs: '100%', sm: '60%' } }}>
          <Typography variant="body2">
            {t('profile.info.badge')}
          </Typography>
          <Typography variant="h3">
            {t('profile.info.title')}
          </Typography>
          <Typography variant="body2">
            {t('profile.info.subtitle')}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            py: 0.8,
            px: 2,
            backgroundColor: 'secondary.main',
            color: 'success.main',
            borderRadius: '999rem',
          }}
        >
          <VerticalSplitOutlinedIcon sx={{ fontSize: '0.85rem' }} />
          <Typography
            variant="body2"
            sx={{
              letterSpacing: '0.023rem',
              fontWeight: 500,
            }}
          >
            {t('profile.info.encrypted')}
          </Typography>
        </Box>
      </Paper>

      <ProfileForm data={data} />
      <DefaultDelivery
        savedAddress={savedAddress}
        addressForm={addressForm}
        setAddressForm={setAddressForm}
        openAdd={openAdd}
        setOpenAdd={setOpenAdd}
      />
      <ProfileChangePassword form={passwordForm} />

      <Paper sx={{ p: 3, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <RestoreOutlinedIcon sx={{ fontSize: '0.75rem' }} />
          <Typography variant="body2">
            {t('profile.info.auditNote')}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button
            disabled={!changed || isChangingPassword}
            sx={{ fontSize: '0.875rem' }}
            type="button"
            onClick={handleDiscardChanges}
          >
            {t('profile.info.discardChanges')}
          </Button>
          <Button
            disabled={!changed || isChangingPassword}
            sx={{ fontSize: '0.875rem',  }}
            type="submit"
            variant="contained"
          >
            {t('profile.info.saveChanges')}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}