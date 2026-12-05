import React from 'react';
import useCart from '../../hooks/useCart';
import { Alert, Box, CircularProgress, Paper, Typography } from '@mui/material';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import PinDropOutlinedIcon from '@mui/icons-material/PinDropOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';

export default function CartLayout() {
  const { data, isPending, isError } = useCart();

  if (isPending) {
    return <CircularProgress />;
  }
  if (isError) {
    return <Alert severity="error">Failed to load cart items</Alert>;
  }
  if (data?.items.length === 0) {
    return (
      <Box>
        <Typography>your cart is empty</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          md: '2fr 1fr',
        },
        gap: 3,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
        <Paper sx={{ p: { xs: 1.5, md: 3 } }}>
          <Box
            sx={{
              p: 3,
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="body2" sx={{ flex: 2 }}>
              PRODUCT DETAILS
            </Typography>
            <Typography variant="body2" sx={{ flex: 1, textAlign: 'center' }}>
              UNIT PRICE
            </Typography>
            <Typography variant="body2" sx={{ flex: 1, textAlign: 'center' }}>
              QUANTITY
            </Typography>
            <Typography variant="body2" sx={{ flex: 1, textAlign: 'center' }}>
              SUBTOTAL
            </Typography>
            <Typography variant="body2" sx={{ width: '50px', textAlign: 'center' }} />
          </Box>

          <Box>
            {data?.items.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
          </Box>
        </Paper>

        <Paper
          sx={{
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PinDropOutlinedIcon />
            <Typography variant="h7">Delivery Zones & Timing</Typography>
          </Box>
          <Typography variant="body2">
            Reliable localized courier directly to your doorstep in Jerusalem,
            Ramallah, Nablus, Hebron, Bethlehem, and 48 regions.
          </Typography>
          <Box
            sx={{
              p: 1.5,
              mt: 3,
              bgcolor: 'secondary.main',
              borderRadius: 2,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 1,
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AccessTimeOutlinedIcon sx={{ fontSize: '1rem' }} />
              <Typography variant="body2">24 - 48 Hours Dispatch</Typography>
            </Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Free ₪600 and more
            </Typography>
          </Box>
        </Paper>
      </Box>
      <CartSummary total={data?.cartTotal} />
    </Box>
  );
}