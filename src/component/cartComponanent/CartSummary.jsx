import { Box, Button, Divider, Paper, Typography } from '@mui/material';
import React from 'react';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

export default function CartSummary({ total }) {
  const { t } = useTranslation();

  return (
    <>
      <Paper sx={{
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        borderRadius: 3,
        position: { xs: 'static', md: 'sticky' },
        top: 150,
      }}>
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Typography variant='h5'>
            {t('cart.summary.title')}
          </Typography>
          <Typography variant='body2'>
            {t('cart.summary.secured')}
          </Typography>
        </Box>
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Typography variant='body2'>
            {t('cart.summary.subtotal')}
          </Typography>
          <Typography variant='body2' sx={{
            fontWeight: '700',
            color: 'text.dark'
          }}>
            ${total?.toFixed(2)}
          </Typography>
        </Box>
        <Divider />
        <Button component={Link} to='/Checkout' fullWidth sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          py: 2,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          borderRadius: 90
        }}>
          <LockOutlinedIcon fontSize='small' />
          <span>
            {t('cart.summary.checkout')}
          </span>
        </Button>
      </Paper>
    </>
  );
}