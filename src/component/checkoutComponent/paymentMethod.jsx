import { Box, FormLabel, Paper, Radio, RadioGroup, Typography } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function PaymentMethod({ paymentMethod, setPaymentMethod }) {
  const { t } = useTranslation();
  const id = React.useId();

  return (
    <Paper sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
      <FormLabel component="legend" id={`${id}-label`} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant='h7' sx={{ bgcolor: 'secondary.dark', px: 1.5, py: 0.8, borderRadius: 90 }}>
          4
        </Typography>
        <Typography variant='h5' sx={{ fontSize: { xs: '1.15rem', sm: '1.5rem' } }}>
          {t('checkout.payment.title')}
        </Typography>
      </FormLabel>

      <RadioGroup
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        sx={{ mt: { xs: 2, sm: 3 }, display: 'flex', flexDirection: 'column', gap: { xs: 1.5, sm: 2 } }}
      >
        <Box
          component="label"
          sx={{
            cursor: 'pointer',
            p: { xs: 1.5, sm: 2 },
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 1, sm: 1.5 },
            bgcolor: paymentMethod === 'visa' ? 'secondary.darker' : 'secondary.main',
            border: '2px solid',
            borderColor: paymentMethod === 'visa' ? 'primary.main' : 'divider',
          }}
        >
          <Radio value="visa" />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography fontWeight={700} sx={{ fontSize: { xs: '0.95rem', sm: '1rem' } }}>
              {t('checkout.payment.methods.visa.label')}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
              {t('checkout.payment.methods.visa.description')}
            </Typography>
          </Box>
          {paymentMethod === 'visa' && <CheckCircleIcon color="primary" fontSize="small" />}
          <LockOutlinedIcon fontSize="small" sx={{ flexShrink: 0 }} />
          <CreditCardOutlinedIcon sx={{ flexShrink: 0 }} />
        </Box>

        <Box
          component="label"
          sx={{
            cursor: 'pointer',
            p: { xs: 1.5, sm: 2 },
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 1, sm: 1.5 },
            bgcolor: paymentMethod === 'cash' ? 'secondary.darker' : 'secondary.main',
            border: '2px solid',
            borderColor: paymentMethod === 'cash' ? 'primary.main' : 'divider',
          }}
        >
          <Radio value="cash" />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography fontWeight={700} sx={{ fontSize: { xs: '0.95rem', sm: '1rem' } }}>
              {t('checkout.payment.methods.cash.label')}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
              {t('checkout.payment.methods.cash.description')}
            </Typography>
          </Box>
          {paymentMethod === 'cash' && <CheckCircleIcon color="primary" fontSize="small" />}
          <PaymentsOutlinedIcon sx={{ flexShrink: 0 }} />
        </Box>
      </RadioGroup>
    </Paper>
  )
}