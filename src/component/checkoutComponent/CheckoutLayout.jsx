import { Alert, Box, Button, CircularProgress, Divider, Paper, Typography } from '@mui/material'
import React, { useState } from 'react'
import FormCheckout from './FormCheckout'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import useCart from '../../hooks/useCart';
import PublishedWithChangesOutlinedIcon from '@mui/icons-material/PublishedWithChangesOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import { Link, useNavigate } from 'react-router';
import useCheckout from '../../hooks/useCheckout';
import { toast } from 'sonner';

export default function CheckoutLayout() {
  const { data, isPending, isError } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [zone, setZone] = useState('westbank');
  const navigate = useNavigate();
  console.log(paymentMethod);
  const { mutate: checkout, isPending: isPlacingOrder } = useCheckout();
  const handelPlaceOrder = () => {
    checkout(paymentMethod, {
      onSuccess: (data) => {
        if (paymentMethod == "visa") {
          window.location.href = data.url;
          return;
        }
        toast.success("order placed successfully")
        navigate('/OrderConfermation');
      },
      onError: (error) => {
        console.log(error);
      }
    })
  }

  if (isPending) {
    return <CircularProgress />
  }
  if (isError) {
    return <Alert severity='error'>Failed to load cart items</Alert>
  }
  return (
    <>
      <Box sx={{
        display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3, alignItems: 'start',
      }}>
        <FormCheckout paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} zone={zone} 
        setZone={setZone} onSubmit={handelPlaceOrder} />
        <Paper sx={{
          p: 4, display: 'flex', flexDirection: 'column', gap: 3, position: { xs: 'static', md: 'sticky' },
          top: 150
        }}>
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'space-between',
            mb: 2
          }}>
            <Typography variant='h5'>
              Order Summary
            </Typography>
            <Typography variant='body2' sx={{
              borderRadius: 90, bgcolor: 'secondary.dark', color: 'primary.main',
              py: 0.5, px: 1.25
            }}>
              {data.items.reduce((sum, item) => sum + item.count, 0)} Items
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {data.items.map((item) => (
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant='h7' sx={{
                  flex: 2, fontWeight: 500
                }}>
                  {item.productName}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>X {item.count}</Typography>
                <Typography variant='body2' sx={{ mt: 0.5, width: 90, textAlign: 'right', fontWeight: '600' }}>
                  ₪{item.totalPrice}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{mt:1, display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant='body2' sx={{
                flex: 2
              }}>
                Subtotal
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ width: 90, textAlign: 'right', fontWeight: '600' }}>
                ₪{data?.cartTotal.toFixed(2)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant='body2' sx={{
                flex: 2
              }}>
                Delivery Fee
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ width: 90, textAlign: 'right', fontWeight: '600' }}>
                ₪{zone === 'westbank' ? 20 : zone === 'jerusalem' ? 30 : 70}</Typography>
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
              <Typography sx={{color:'primary.main'}} variant='h3'>
                ₪{data.cartTotal + (zone === 'westbank' ? 20 : zone === 'jerusalem' ? 30 : 70)}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button type='submit' form='checkoutForm' disabled={isPlacingOrder} fullWidth sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              py: 2,
              background: '#264764',
              color: '#ffffff',
              borderRadius: 90

            }}>
              <LockOutlinedIcon fontSize='small' />
              <span style={{fontSize:'0.875rem'}}>
                Place Order · ₪{data.cartTotal + (zone === 'westbank' ? 20 : zone === 'jerusalem' ? 30 : 70)}
              </span>
            </Button>
            <Typography variant='body2' sx={{ px: 1.1 }}>
              By placing your order, you agree to TAIF Terms & Family
              Return Policy.
            </Typography>
          </Box>
          <Divider />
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
