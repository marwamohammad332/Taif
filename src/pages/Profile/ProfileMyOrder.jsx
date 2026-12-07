import React from 'react'
import useProfile from '../../hooks/useProfile'
import { Alert, Badge, Box, CircularProgress, Paper, Typography } from '@mui/material';
import styled from '@emotion/styled';
import PinDropOutlinedIcon from '@mui/icons-material/PinDropOutlined';
import { useTranslation } from 'react-i18next';
const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#44b700',
    color: '#44b700',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

export default function () {
  const { t, i18n } = useTranslation();
  const { data, isPending, isError } = useProfile();
  const savedAddress = JSON.parse(localStorage.getItem('default_address'));


  if (isPending) {return( 
  <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
    <CircularProgress />
  </Box>
  )}
  if (isError) return <Alert>{t('profile.orders.loadError')}</Alert>;
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2.5, md: 4 }, minWidth: 0 }}>
        <Paper
          sx={{
            p: { xs: 2, md: 3 },
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography variant='h4' sx={{ fontSize: { xs: '1.35rem', md: '2.125rem' },lineHeight:1.5 }}>
              {t('profile.orders.title')}
            </Typography>
            <Typography sx={{ mt: 0.5 }} variant='body2'>
              {t('profile.orders.subtitle')}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
            <Typography variant='body2'>
              {t('profile.orders.updatedJustNow')}
            </Typography>
            <StyledBadge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              variant="dot"
            >
            </StyledBadge>
          </Box>
        </Paper>
        {data.orders?.map((order) => (
          <Paper
            key={order.id}
            sx={{
              p: { xs: 2, md: 3 },
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box sx={{ minWidth: 0, width: '100%' }}>
              <Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.5 }}>
                  <Typography sx={{ fontWeight: "700", color: 'primary.main' }} variant='body2'>
                    #{order.id}
                  </Typography>
                  <Typography variant='body2'>
                    ● {t('profile.orders.placedOn', {
                      date: new Date(order.orderDate).toLocaleDateString(
                        i18n.language === 'ar' ? 'ar-PS' : 'en-US',
                        {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        }
                      ),
                    })}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                  <PinDropOutlinedIcon fontSize='0.75rem' />
                  <Typography sx={{ fontWeight: '500' }} variant='body2'>
                    {savedAddress?.zone}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.5, py: { xs: 2, md: 3 } }}>
                <Typography variant='body2'>
                  {t('profile.orders.totalPaid')}
                </Typography>
                <Typography variant='h5' sx={{ color: 'primary.main', fontSize: { xs: '1.15rem', md: '1.5rem' } }}>
                  ₪{order.amountPaid}
                </Typography>
              </Box>
            </Box>
            <Typography
              variant='body2'
              sx={{
                px: 1.2,
                py: 0.5,
                color: 'success.main',
                bgcolor: 'success.light',
                borderRadius: 90,
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {t('profile.orders.status', { status: order.status })}
            </Typography>

          </Paper>
        ))}

      </Box>
    </>
  )
}
