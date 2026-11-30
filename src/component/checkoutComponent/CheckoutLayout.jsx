import { Alert, Avatar, Badge, Box, Button, CircularProgress, Paper, Typography } from '@mui/material'
import React from 'react'
import FormCheckout from './FormCheckout'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import useCart from '../../hooks/useCart';
import PublishedWithChangesOutlinedIcon from '@mui/icons-material/PublishedWithChangesOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import { Link } from 'react-router';

export default function CheckoutLayout() {
  const { data, isPending, isError } = useCart();

  if (isPending) {
    return <CircularProgress />
  }
  if (isError) {
    return <Alert severity='error'>Failed to load cart items</Alert>
  }
  return (
    <>
      <Box sx={{
        display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3
      }}>
        <FormCheckout />
        <Paper sx={{
          p: 4, display: 'flex', flexDirection: 'column', gap: 2
        }}>
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'space-between',
            mb: 2
          }}>
            <Typography variant='h4'>
              Order Summary
            </Typography>
            <Typography sx={{
              borderRadius: 90, bgcolor: 'secondary.dark', color: 'primary.main',
              py: 0.5, px: 1.25
            }}>
              {data.items.reduce((sum, item) => sum + item.count, 0)} Items
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {data.items.map((item) => (
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography sx={{
                  flex: 2,fontWeight:500
                }}>
                  {item.productName}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>X {item.count}</Typography>
                <Typography fontWeight={700} sx={{ mt: 0.5, flex: 1,fontWeight:500 }}>
                  ${item.totalPrice}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant='body2' sx={{
                flex: 2
              }}>
                Subtotal
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ flex: 1,fontWeight:500 }}>
                ${data?.cartTotal.toFixed(2)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant='body2' sx={{
                flex: 2
              }}>
                Delivery Fee
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ flex: 1,fontWeight:500 }}>
                $ 8</Typography>
            </Box>
            <Box sx={{
              display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between', p: 2,
              bgcolor: 'secondary.main', borderRadius: 3
            }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant='body2' sx={{ fontWeight: '700' }}>
                  Total Amount
                </Typography>
                <Typography variant='body2'>
                  Includes taxes & duties
                </Typography>
              </Box>
              <Typography variant='h3'>

              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button component={Link} to='/Checkout' fullWidth sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              py: 2,
              background: '#264764',
              color: '#ffffff',
              borderRadius: 90

            }}>
              <LockOutlinedIcon />
              <span>
                Place Order ·
              </span>
            </Button>
            <Typography variant='body2' sx={{ px: 1.1 }}>
              By placing your order, you agree to TAIF Terms & Family
              Return Policy.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 3 }}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <VerifiedUserOutlinedIcon fontSize='0.85rem' />
              <Typography variant='body2'>
                256-bit Bank Grade Encrypted Checkout
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <PublishedWithChangesOutlinedIcon fontSize='0.85rem' />
              <Typography variant='body2'>
                14-day Hassle-Free Local Returns & Exchanges              
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <SupportAgentOutlinedIcon fontSize='0.85rem' />
              <Typography variant='body2'>
              Direct WhatsApp Concierge: +972 59-000-0000
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </>


  )
}
