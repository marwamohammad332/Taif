import { Box, Button, Divider, Paper, Typography } from '@mui/material';
import React from 'react';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

export default function CartSummary({ subtotal, totalDiscount, cartTotal }) {
  const { t } = useTranslation();

  return (
    <>
      <Paper sx={{
        p: { xs: 2, md: 3 },
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 2, md: 3 },
        borderRadius: 3,
        position: { xs: 'static', md: 'sticky' },
        top: 150,
      }}>
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}>
          <Typography variant='h5' sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}>
            {t('cart.summary.title')}
          </Typography>
          <Typography variant='body2' sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}>
            {t('cart.summary.secured')}
          </Typography>
        </Box>

        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Typography variant='body2' sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
            {t('cart.summary.subtotal')}
          </Typography>
          <Typography variant='body2' sx={{
            fontWeight: '700',
            color: 'text.dark',
            fontSize: { xs: '0.8rem', md: '0.875rem' },
          }}>
            ₪{subtotal?.toFixed(2)}
          </Typography>
        </Box>

        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Typography variant='body2' sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
            {t('cart.summary.Discoun')}
          </Typography>
          <Typography variant='body2' sx={{
            fontWeight: '700',
            color: 'text.dark',
            fontSize: { xs: '0.8rem', md: '0.875rem' },
          }}>
            -₪{totalDiscount?.toFixed(2)}
          </Typography>
        </Box>

        <Divider />

        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}>
          <Box>
            <Typography variant='h7' sx={{
              color: 'text.dark',
              display: 'block',
              fontSize: { xs: '0.95rem', md: '1.1rem' },
              mb:0.5
            }}>
              {t('cart.summary.estimatedTotal')}
            </Typography>
            <Typography variant='body2' sx={{ fontSize: { xs: '0.7rem', md: '0.875rem' } }}>
              {t('cart.summary.includesVat')}
            </Typography>
          </Box>
          <Typography variant='h6' sx={{ fontSize: { xs: '0.85rem', md: '1rem' },fontWeight:'700', whiteSpace: 'nowrap' ,color:'primary.main'}}>
            ₪{cartTotal?.toFixed(2)}
          </Typography>
        </Box>

        <Button component={Link} to='/Checkout' fullWidth sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          py: { xs: 1.5, md: 2 },
          fontSize: { xs: '0.7rem', md: '1rem' },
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