import React from 'react'; import useCart from '../../hooks/useCart'; import { Alert, Box, Paper, Skeleton, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'; import CartItem from './CartItem'; import CartSummary from './CartSummary'; import PinDropOutlinedIcon from '@mui/icons-material/PinDropOutlined'; import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined'; import { useTranslation } from 'react-i18next';

export default function CartLayout() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useCart();

  if (isPending) {
    return (
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr)' },
          gap: { xs: 2, sm: 2.5, md: 3 },
          alignItems: 'start',
          width: '100%',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, md: 3 }, minWidth: 0 }}>
          <Paper sx={{ p: { xs: 1.5, sm: 2, md: 3 }, borderRadius: 3 }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} variant="rounded" height={72} sx={{ mb: i < 2 ? 1.5 : 0, borderRadius: 2 }} />
            ))}
          </Paper>
          <Paper sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderRadius: 3 }}>
            <Skeleton variant="text" width="40%" height={28} />
            <Skeleton variant="text" width="85%" height={20} />
            <Skeleton variant="rounded" height={44} sx={{ mt: 2, borderRadius: 2 }} />
          </Paper>
        </Box>
        <Paper sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderRadius: 3 }}>
          <Skeleton variant="rounded" height={220} sx={{ borderRadius: 2 }} />
        </Paper>
      </Box>
    );
  }

  if (isError) {
    return <Alert severity="error">{t('cart.layout.failedToLoad')}</Alert>;
  }

  if (!data?.items?.length) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <Typography>{t('cart.layout.empty')}</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr)' },
        gap: { xs: 2, sm: 2.5, md: 3 },
        alignItems: 'start',
        width: '100%',
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, md: 3 }, minWidth: 0 }}>
        <Paper sx={{ p: { xs: 1.5, sm: 2, md: 3 }, borderRadius: 3, overflow: 'hidden' }}>
          <TableContainer sx={{ width: '100%', overflowX: 'auto' }}>
            <Table sx={{ minWidth: { xs: 520, sm: 600 } }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    {t('cart.layout.image')}
                  </TableCell>
                  <TableCell sx={{ width: '40%', whiteSpace: 'nowrap' }}>
                    {t('cart.layout.productDetails')}
                  </TableCell>
                  <TableCell align="center" sx={{ whiteSpace: 'nowrap' }}>
                    {t('cart.layout.unitPrice')}
                  </TableCell>
                  <TableCell align="center" sx={{ whiteSpace: 'nowrap' }}>
                    {t('cart.layout.quantity')}
                  </TableCell>
                  <TableCell align="center" sx={{ whiteSpace: 'nowrap' }}>
                    {t('cart.layout.subtotal')}
                  </TableCell>
                  <TableCell sx={{ width: 50 }} />
                </TableRow>
              </TableHead>
              <TableBody>
                {data.items.map((item) => (
                  <CartItem key={item.productId} item={item} />
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <Paper
          sx={{
            p: { xs: 2, sm: 2.5, md: 3 },
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            borderRadius: 3,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <PinDropOutlinedIcon fontSize="small" />
            <Typography
              variant="subtitle1"
              component="h2"
              sx={{ fontWeight: 600, fontSize: { xs: '0.95rem', md: '1rem' } }}
            >
              {t('cart.layout.deliveryTitle')}
            </Typography>
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.6, fontSize: { xs: '0.82rem', md: '0.875rem' } }}
          >
            {t('cart.layout.deliveryDescription')}
          </Typography>

          <Box
            sx={{
              p: { xs: 1.25, sm: 1.5 },
              mt: { xs: 2, md: 3 },
              bgcolor: 'secondary.main',
              borderRadius: 2,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              flexWrap: 'wrap',
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 1,
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AccessTimeOutlinedIcon sx={{ fontSize: '1rem' }} />
              <Typography variant="body2">{t('cart.layout.dispatchTime')}</Typography>
            </Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {t('cart.layout.freeShipping')}
            </Typography>
          </Box>
        </Paper>
      </Box>

      <CartSummary subtotal={data?.subTotal} totalDiscount={data?.totalDiscount} cartTotal={data?.cartTotal} />
    </Box>
  );
}