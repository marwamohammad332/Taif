import { Box,  FormLabel, Paper, Radio, RadioGroup, Typography } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import React from 'react';

export default function PaymentMethod({paymentMethod, setPaymentMethod}) {
    const id = React.useId();
  return (
    <Paper sx={{ p: 4 }}>
          <FormLabel component="legend" id={`${id}-label`} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant='h7' sx={{ bgcolor: 'secondary.dark', px: 1.5,py:0.8, borderRadius: 90 }}>
              4
            </Typography>
            <Typography variant='h5'>
              Payment Method Choice
            </Typography>
          </FormLabel >
          <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}
             sx={{mt:3, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              component="label"
              sx={{
                cursor: 'pointer', p: 2, borderRadius: 3,
                display: 'flex', alignItems: 'center', gap: 1.5,
                bgcolor: paymentMethod === 'visa' ? 'secondary.darker' : 'secondary.main',
                border: '2px solid',
                borderColor: paymentMethod === 'visa' ? 'primary.main' : 'divider',
              }}
            >
              <Radio value="visa" />
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700}>Credit Card / Debit Card</Typography>
                <Typography variant="body2" color="text.secondary">
                  Visa, MasterCard, or Local Bank Debit Cards
                </Typography>
              </Box>
              <LockOutlinedIcon fontSize="small" />
              <CreditCardOutlinedIcon />
            </Box>
            <Box
              component="label"
              sx={{
                cursor: 'pointer', p: 2, borderRadius: 3,
                display: 'flex', alignItems: 'center', gap: 1.5,
                bgcolor: paymentMethod === 'cash' ? 'secondary.darker' : 'secondary.main',
                border: '2px solid',
                borderColor: paymentMethod === 'cash' ? 'primary.main' : 'divider',
              }}
            >
              <Radio value="cash" />
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700}>Cash on Delivery (COD)</Typography>
                <Typography variant="body2" color="text.secondary">
                  Pay with physical cash after examining items
                </Typography>
              </Box>
              <PaymentsOutlinedIcon />
            </Box>
          </RadioGroup>
        </Paper>
  )
}
