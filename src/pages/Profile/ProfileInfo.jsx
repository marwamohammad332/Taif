import { Alert, Box, CircularProgress, Paper, Typography } from '@mui/material';
import React from 'react'
import useProfile from '../../hooks/useProfile';
import VerticalSplitOutlinedIcon from '@mui/icons-material/VerticalSplitOutlined';
import ProfileForm from '../../component/ProfileComponent/ProfileForm';
import DefaultDelivery from '../../component/ProfileComponent/DefaultDelivery';



export default function ProfileInfo() {
  const { data, isPending, isError } = useProfile();

  if (isPending) return <CircularProgress />;
  if (isError) return <Alert> Faild to load information</Alert>;

  return (
    <>
      <Box sx={{display:'flex',flexDirection:'column',gap:4}}>
        <Paper sx={{ p: 3, display:'flex', alignItems:'center',gap:2,justifyContent:'space-between' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 ,width:'60%'}}>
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
        <ProfileForm />
        <DefaultDelivery />
      </Box>
    </>
  )
}
