import { Alert, Box, Button, CircularProgress, Divider, Paper, Typography } from '@mui/material'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import FormCheckout from './FormCheckout'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined'
import PublishedWithChangesOutlinedIcon from '@mui/icons-material/PublishedWithChangesOutlined'
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined'
import useCart from '../../hooks/useCart'
import useCheckout from '../../hooks/useCheckout'

const fees = { westbank: 20, jerusalem: 30, inside48: 70 }
const iconSx = { fontSize: '1rem' }

export default function CheckoutLayout() {
  const { t } = useTranslation()
  const { data, isPending, isError } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [zone, setZone] = useState('westbank')
  const navigate = useNavigate()
  const { mutate: checkout, isPending: isPlacingOrder } = useCheckout()

  const handelPlaceOrder = () => {
    checkout(paymentMethod, {
      onSuccess: (data) => {
        if (paymentMethod === 'visa') {
          sessionStorage.setItem('pendingVisaOrder', 'true');
          window.location.replace(data.url);
          return;
        }
        toast.success(t('checkout.summary.orderSuccess'))
        console.log(data)
        navigate('/OrderConfermation', {
          replace: true,
          state:
          {
            orderSuccess: true,
            zone,

          }
        })
      },
      onError: () => {
        toast.error(t('checkout.summary.orderFailed'))
      },
    })
  }

  if (isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress />
      </Box>
    )
  }
  if (isError) {
    return <Alert severity="error">{t('cart.layout.failedToLoad')}</Alert>
  }

  const itemsCount = data.items.reduce((sum, item) => sum + item.count, 0)
  const deliveryFee = fees[zone]
  const total = data.cartTotal + deliveryFee

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
        gap: 3,
        alignItems: 'start',
      }}
    >
      <FormCheckout
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        zone={zone}
        setZone={setZone}
        onSubmit={handelPlaceOrder}
      />

      <Paper
        sx={{
          p: { xs: 2, sm: 3, md: 4 },
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          position: { xs: 'static', md: 'sticky' },
          top: 150,
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 2,
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Typography variant="h5">{t('checkout.summary.title')}</Typography>
          <Typography
            variant="body2"
            sx={{
              borderRadius: 90,
              bgcolor: 'secondary.dark',
              color: 'primary.main',
              py: 0.5,
              px: 1.25,
              whiteSpace: 'nowrap',
            }}
          >
            {itemsCount}{' '}
            {itemsCount === 1 ? t('checkout.summary.item') : t('checkout.summary.items')}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {data.items.map((item) => (
            <Box
              key={item.productId}
              sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}
            >
              <Box
                component="img"
                src={item.productImage}
                alt={item.productName}
                sx={{
                  width: { xs: 56, md: 80 },
                  height: { xs: 56, md: 80 },
                  objectFit: 'cover',
                  borderRadius: 2,
                  display: 'block',
                }}
              />
              <Typography variant="body1" sx={{ flex: 2, fontWeight: 500, minWidth: 0 }}>
                {item.productName}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ flex: 1, whiteSpace: 'nowrap' }}>
                x {item.count}
              </Typography>
              <Typography
                variant="body2"
                sx={{ minWidth: 70, textAlign: 'end', fontWeight: 600, whiteSpace: 'nowrap' }}
              >
                ₪{item.totalPrice}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="body2" sx={{ flex: 2 }}>
              {t('checkout.summary.subtotal')}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ minWidth: 70, textAlign: 'end', fontWeight: 600 }}
            >
              ₪{data.cartTotal.toFixed(2)}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="body2" sx={{ flex: 2 }}>
              {t('checkout.summary.deliveryFee')}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ minWidth: 70, textAlign: 'end', fontWeight: 600 }}
            >
              ₪{deliveryFee}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 2,
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 2,
              bgcolor: 'secondary.main',
              borderRadius: 3,
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                {t('checkout.summary.totalAmount')}
              </Typography>
              <Typography variant="body2">{t('checkout.summary.includesTaxes')}</Typography>
            </Box>
            <Typography
              sx={{ color: 'primary.main', fontSize: { xs: '1.75rem', md: '2.25rem' } }}
              variant="h3"
            >
              ₪{total}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Button
            type="submit"
            variant='contained'
            form="checkoutForm"
            disabled={isPlacingOrder}
            fullWidth
            startIcon={<LockOutlinedIcon fontSize="small" />}
            sx={{
              py: 2,
              borderRadius: 90,
              fontSize: '0.875rem',
            }}
          >
            {t('checkout.summary.placeOrder')} · ₪{total}
          </Button>
          <Typography variant="body2" sx={{ px: 1.1 }}>
            {t('checkout.summary.terms')}
          </Typography>
        </Box>

        <Divider />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: { xs: 0, md: 3 } }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <VerifiedUserOutlinedIcon sx={iconSx} />
            <Typography variant="body2">{t('checkout.summary.encrypted')}</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <PublishedWithChangesOutlinedIcon sx={iconSx} />
            <Typography variant="body2">{t('checkout.summary.returns')}</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <SupportAgentOutlinedIcon sx={iconSx} />
            <Typography variant="body2">
              {t('checkout.summary.whatsapp')} <bdi>+972 59-000-0000</bdi>
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}