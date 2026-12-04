import React from 'react'
import useProfile from '../../hooks/useProfile'
import { Alert, Badge, Box, CircularProgress, Paper, Typography } from '@mui/material';
import styled from '@emotion/styled';
import PinDropOutlinedIcon from '@mui/icons-material/PinDropOutlined';


export default function () {

  const { data, isPending, isError } = useProfile();
  const savedAddress = JSON.parse(localStorage.getItem('default_address'));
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

  if (isPending) return <CircularProgress />;
  if (isError) return <Alert> Faild to load orders</Alert>;
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant='h4'>
              My Orders
            </Typography>
            <Typography sx={{ mt: 0.5 }} variant='body2'>
              Track current shipments and view purchase history for your household.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant='body2'>
              Updated just now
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
          <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Typography sx={{ fontWeight: "700", color: 'primary.main' }} variant='body2'>
                    #{order.id}
                  </Typography>
                  <Typography variant='body2'>● Placed on {new Date(order.orderDate).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                  <PinDropOutlinedIcon fontSize='0.75rem' />
                  <Typography sx={{ fontWeight: '500' }} variant='body2'>
                    {savedAddress?.zone}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, py: 3 }}>
                <Typography variant='body2'>
                  Total Paid (incl. shipping):
                </Typography>
                <Typography variant='h5' sx={{ color: 'primary.main' }}>
                  ₪{order.amountPaid}
                </Typography>
              </Box>
            </Box>
            <Typography variant='body2' sx={{
              px: 1, py: 0.5, color: 'success.main', bgcolor: 'success.light',
              borderRadius: 90
            }}>
              Status: {order.status}
            </Typography>

          </Paper>
        ))}

      </Box>

    </>
  )
}
