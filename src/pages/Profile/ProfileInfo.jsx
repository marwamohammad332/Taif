import { Alert, Box, Button, CircularProgress, Paper, Typography } from '@mui/material';
import React, { useState } from 'react'
import useProfile from '../../hooks/useProfile';
import VerticalSplitOutlinedIcon from '@mui/icons-material/VerticalSplitOutlined';
import ProfileForm from '../../component/ProfileComponent/ProfileForm';
import DefaultDelivery from '../../component/ProfileComponent/DefaultDelivery';
import RestoreOutlinedIcon from '@mui/icons-material/RestoreOutlined';
import { toast } from 'sonner';
import { Watch } from 'react-hook-form';


const emptyAddress = {
  city: '',
  neighborhood: '',
  street: '',
  zone: 'westbank',
};

  export default function ProfileInfo() {
  const { data, isPending, isError } = useProfile();

  const initialAddress = localStorage.getItem('default_address')
    ? { ...emptyAddress, ...JSON.parse(localStorage.getItem('default_address')) }
    : null;

  const [savedAddress, setSavedAddress] = useState(initialAddress);
  const [addressForm, setAddressForm] = useState(initialAddress || emptyAddress);
  const [openAdd, setOpenAdd] = useState(false);
  const changed = JSON.stringify(addressForm) !== JSON.stringify(savedAddress || emptyAddress);

  const handleSaveChanges = (e) => {
    e.preventDefault();
    

    if (openAdd || addressForm.city || addressForm.street) {
      setSavedAddress(addressForm);
      localStorage.setItem('default_address', JSON.stringify(addressForm));
    }

    setOpenAdd(false);
    
     toast.success('Profile updated successfully',{ position: 'top-center' }) ;
  };

  const handleDiscardChanges = () => {
    setAddressForm(savedAddress || emptyAddress);
    setOpenAdd(false);
     toast('Changes discarded.',{ position: 'top-center' });
  };

  if (isPending) return <CircularProgress />;
  if (isError) return <Alert severity="error">Failed to load information</Alert>;

  return (
    <>
      <Box component="form"
        onSubmit={handleSaveChanges}
        sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, width: '60%' }}>
            <Typography variant='body2'>
              ACCOUNT SETTINGS
            </Typography>
            <Typography variant='h3'>
              Account Information
            </Typography>
            <Typography variant='body2'>
              Update your personal details, default delivery address, and security settings for
              frictionless domestic ordering.
            </Typography>
          </Box>
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 1,
            py: 0.8, px: 2, backgroundColor: 'secondary.main', color: 'success.main',
            borderRadius: '9999px'
          }}>
            <VerticalSplitOutlinedIcon fontSize='0.85rem' />
            <Typography variant='body2' sx={{
              letterSpacing: '0.023rem', fontWeight: '500'
            }}>
              End-to-End Encrypted
            </Typography>
          </Box>
        </Paper>
        <ProfileForm data={data} />
        <DefaultDelivery savedAddress={savedAddress} addressForm={addressForm}
          setAddressForm={setAddressForm} openAdd={openAdd} setOpenAdd={setOpenAdd} />

        
        <Paper sx={{p:3,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <Box sx={{display:'flex',alignItems:'center',gap:0.5}}>
            <RestoreOutlinedIcon fontSize='0.75rem' />
            <Typography variant='body2'>
              All changes are audited and logged for family account protection.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button  disabled={!changed} sx={{fontSize:'0.875rem'}} type="button" onClick={handleDiscardChanges}>
              Discard Changes
            </Button>
            <Button  disabled={!changed} sx={{fontSize:'0.875rem',borderRadius:90}} type="submit" variant="contained">
              Save Changes
            </Button>
          </Box>
        </Paper>

      </Box>
    </>
  )
}
