import { Alert, Box, Button, CircularProgress, Container, Paper, Step, StepLabel, Stepper, Typography } from '@mui/material'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import useProfile from '../../hooks/useProfile';
import PinDropOutlinedIcon from '@mui/icons-material/PinDropOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import FamilyRestroomOutlinedIcon from '@mui/icons-material/FamilyRestroomOutlined';
import { Link } from 'react-router';
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
import { useTranslation } from 'react-i18next';

const steps = ['Pending', 'Preparing', 'Shipped', 'Delivered'];
const defaultAddress = {
  city: '',
  neighborhood: '',
  street: '',
  zone: 'westbank',
};
const fee = (zone) => {
  if (zone === 'westbank') return 20;
  if (zone === 'jerusalem') return 30;
  if (zone === 'inside48') return 70;
  return 20;
};
const flexRowSX = {
  display: 'flex', alignItems: 'center'
};
const flexColumnSX = {
  display: 'flex', flexDirection: 'column',
}

export default function OrderConfermation() {
  const { t, i18n } = useTranslation();
  const { data, isPending, isError } = useProfile();
  const latestOrder = data?.orders?.[data?.orders?.length - 1];
  const latestOrderId = latestOrder?.id;
  const address = localStorage.getItem('default_address');
  const savedAddress = {
    ...defaultAddress,
    ...(address ? JSON.parse(address) : {}),
  };

  const getZoneLabel = (zone) => {
    if (!zone) return '';
    const normalized = String(zone).toLowerCase();
    if (normalized === 'westbank') return t('orderConfirmation.zones.westbank');
    if (normalized === 'jerusalem') return t('orderConfirmation.zones.jerusalem');
    if (normalized === 'inside48') return t('orderConfirmation.zones.inside48');
    return zone;
  };

  const localizedZone = getZoneLabel(savedAddress?.zone);

  const fullAddress = [
    savedAddress?.street,
    savedAddress?.neighborhood,
    savedAddress?.city,
  ].filter(Boolean)
    .join(', ');
  const deliveryFee = fee(savedAddress?.zone);
  if (isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress />
      </Box>
    )
  }
  if (isError) return <Alert severity="error">{t('profile.info.loadError')}</Alert>;

  return (
    <>
      <Box sx={{
        px: { xs: 1.5, sm: 3, md: 4 }, pt: { xs: 3, md: 4 }, pb: { xs: 2, md: 0 },
        backgroundImage:
          'radial-gradient(circle at 50% 25%, rgba(38, 71, 100, 0.22), rgba(206, 232, 223, 0.45) 45%, transparent 75%)'
      }}>
        <Box sx={{ ...flexColumnSX, gap: 0.5, alignItems: 'center', justifyContent: 'center' }}>
          <Box sx={{ mb: 2, p: 2, display: 'flex', alignItems: 'center', bgcolor: 'success.dark', borderRadius: 90 }}>
            <CheckCircleIcon sx={{ color: 'success.main' }} />
          </Box>
          <Typography variant='body2' sx={{ textAlign: 'center', color: 'success.main' }}>
            {t('orderConfirmation.badge')}
          </Typography>
          <Typography
            sx={{
              maxWidth: { xs: '100%', sm: '80%', md: '43.4%' }, textAlign: 'center',
              fontSize: { xs: '1rem', sm: '1.25rem', md: '2rem' }, color: 'text.dark'
            }}
            variant='h3' >
            {t('orderConfirmation.thankYou', { name: data?.fullName })}!
          </Typography>
          <Typography
            sx={{
              mb: 2,
              maxWidth: { xs: '100%', sm: '80%', md: '43.4%' },
              textAlign: 'center',
            }}
            variant='body1'>
            {t('orderConfirmation.subtitle')}
          </Typography>
          <Box sx={{
            ...flexRowSX, flexWrap: 'wrap', justifyContent: 'center', gap: 1,
            py: 1, px: { xs: 2, sm: 3 }, bgcolor: 'secondary.main', borderRadius: 90, mb: 4
          }}>
            <Typography variant='body2' sx={{ fontWeight: '700', color: 'text.dark' }}>
              {t('orderConfirmation.orderNumber', { id: latestOrderId })}
            </Typography>
            <Typography>•</Typography>
            <Typography variant='body2'>{t('orderConfirmation.placedOn', {
              date: latestOrder?.orderDate
                ? new Date(latestOrder.orderDate).toLocaleDateString(
                  i18n.language === 'ar' ? 'ar-PS' : 'en-US',
                  {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  }) : '—',
            })}
            </Typography>
          </Box>
        </Box>
        <Container sx={{ p: { xs: 1.5, sm: 2.5, md: 4 }, borderRadius: 3, bgcolor: 'background.default', ...flexColumnSX, gap: { xs: 2.5, md: 4 } }}>
          <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, ...flexColumnSX, gap: { xs: 2.5, md: 4 } }}>
            <Box>
              <Typography variant='h5'>
                {t('orderConfirmation.progress.title')}
              </Typography>
              <Typography sx={{ mt: 0.5 }} variant='body2'>
                {t('orderConfirmation.progress.subtitle')}
              </Typography>
            </Box>
            <Box sx={{ width: '100%', overflowX: 'auto' }}>
              <Stepper
                activeStep={1}
                alternativeLabel
                sx={{
                  minWidth: { xs: 300, sm: 'auto' },
                  '& .MuiStepLabel-label': {
                    fontSize: { xs: '0.72rem', sm: '0.875rem' }, py: 2
                  },
                }}
              >
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{t(`orderConfirmation.steps.${label.toLowerCase()}`)}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>
          </Paper>
          <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, ...flexColumnSX, gap: { xs: 2.5, md: 4 } }}>
            <Box sx={{ ...flexRowSX, flexWrap: 'wrap', gap: 1, justifyContent: 'space-between' }}>
              <Box sx={{ ...flexRowSX, gap: 0.5 }}>
                <PinDropOutlinedIcon />
                <Typography variant='h6'>
                  {t('orderConfirmation.delivery.title')}
                </Typography>
              </Box>
              <Typography variant='body2' sx={{ px: 1, py: 0.5, bgcolor: 'secondary.dark', borderRadius: 90 }}>
                {t('orderConfirmation.delivery.zone', { zone: localizedZone })}
              </Typography>
            </Box>
            <Box sx={{ display: 'grid', alignItems: 'self-start', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 4 } }}>
              <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'secondary.main', ...flexColumnSX, gap: 0.5 }}>
                <Typography variant='body2'>
                  {t('orderConfirmation.delivery.recipientAddressLabel')}
                </Typography>
                <Typography variant='body1' sx={{ fontWeight: 600 }}>
                  {t('orderConfirmation.cod')}
                </Typography>
                <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>
                  {fullAddress}
                </Typography>
                <Box sx={{ mt: 1, ...flexRowSX, gap: 0.5 }}>
                  <LocalPhoneOutlinedIcon />
                  <Typography variant='body1'>
                    {savedAddress.countryCode}{savedAddress.phone}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'secondary.main', ...flexColumnSX, gap: 0.5 }}>
                <Typography variant='body2'>
                  {t('orderConfirmation.delivery.serviceOptionLabel')}
                </Typography>
                <Box sx={{ ...flexRowSX, flexWrap: 'wrap', gap: 0.5 }}>
                  <Typography variant='body1' sx={{ fontWeight: 500, color: 'primary.main' }}>
                    {t('orderConfirmation.cod')}
                  </Typography>
                  <Typography variant='body2' sx={{ p: 0.5, bgcolor: 'success.light', borderRadius: 2 }}>
                    {t('orderConfirmation.delivery.eta')}
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{}}>
                  {t('orderConfirmation.delivery.description')}
                </Typography>
                <Box sx={{ mt: 1, ...flexRowSX, flexWrap: 'wrap', gap: 0.5 }}>
                  <Typography variant='body1'>
                    {t('orderConfirmation.delivery.chargeLabel')}
                  </Typography>
                  <Typography variant='body1' sx={{ fontWeight: '600', color: 'primary.main' }}>
                    ₪{deliveryFee}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>
          <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, ...flexColumnSX, gap: 2 }}>
            <Box sx={{ ...flexRowSX, flexWrap: 'wrap', gap: 1, justifyContent: 'space-between' }}>
              <Box sx={{ ...flexRowSX, gap: 0.5 }}>
                <PaymentsOutlinedIcon />
                <Typography variant='h6'>
                  {t('orderConfirmation.payment.title')}
                </Typography>
              </Box>
              <Typography variant='body2' sx={{ px: 1, py: 0.5, bgcolor: 'success.light', color: 'success.main', borderRadius: 90 }}>
                {t('orderConfirmation.payment.uponArrival')}
              </Typography>
            </Box>
            <Box sx={{
              ...flexRowSX, flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between',
              gap: 2, p: 2, borderRadius: 3, bgcolor: 'secondary.main'
            }}>
              <Box sx={{ ...flexRowSX, justifyContent: 'space-between' }}>
                <Box sx={{ ...flexRowSX, alignItems: 'flex-start', gap: 2 }}>
                  <Box sx={{ ...flexRowSX, p: 1.5, flexShrink: 0, borderRadius: 90, bgcolor: 'success.light', color: 'success.main' }}>
                    <HandshakeOutlinedIcon />
                  </Box>
                  <Box>
                    <Typography variant='h6'>
                      {t('orderConfirmation.cod')}
                    </Typography>
                    <Typography variant='body2'>
                      {t('orderConfirmation.payment.exactChangeNote')}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box sx={{ ...flexColumnSX, alignItems: { xs: 'flex-start', sm: 'flex-end' }, flexShrink: 0 }}>
                <Typography variant='body2'>
                  {t('orderConfirmation.payment.payableToCourier')}
                </Typography>
                <Typography variant='h5' sx={{ color: 'primary.main', fontSize: { xs: '1rem', md: '1.5rem' } }}>
                  ₪{latestOrder.amountPaid}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ ...flexRowSX, gap: 0.5 }}>
              <VerifiedUserOutlinedIcon fontSize='0.75rem' sx={{ flexShrink: 0 }} />
              <Typography variant='body2'>
                {t('orderConfirmation.payment.inspectionNote')}
              </Typography>
            </Box>
          </Paper>
          <Box sx={{
            ...flexRowSX,
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            p: { xs: 2, sm: 3 }, borderRadius: 3, bgcolor: 'secondary.main'
          }}>
            <Box sx={{ ...flexRowSX, alignItems: 'flex-start', gap: 2 }}>
              <Box sx={{ ...flexRowSX, p: 1.5, flexShrink: 0, borderRadius: 90, bgcolor: 'secondary.darker', color: 'primary.main' }}>
                <FamilyRestroomOutlinedIcon />
              </Box>
              <Box>
                <Typography variant='h6'>
                  {t('orderConfirmation.guarantee.title')}
                </Typography>
                <Typography variant='body2'>
                  {t('orderConfirmation.guarantee.description')}
                </Typography>
              </Box>
            </Box>
          </Box>
          <Paper
            sx={{
              p: { xs: 2, sm: 3, md: 4 },
              ...flexRowSX,
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'stretch', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box sx={{ ...flexRowSX, flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
              <Button component={Link} to={'/'} variant='contained' sx={{
                fontSize: '0.75rem', px: 3, py: 1,
                lineHeight: 1.5, textAlign: 'center'
              }}>
                {t('orderConfirmation.actions.backHome')}
              </Button>
              <Button component={Link} to={'/CategoriesPage'} variant='contained' sx={{
                fontSize: '0.75rem', fontWeight: '400', bgcolor: 'success.light',
                color: 'success.main', px: 3, py: 1, lineHeight: 1.5, textAlign: 'center'
              }}>
                {t('orderConfirmation.actions.continueShopping')}
              </Button>
            </Box>
            <Box sx={{ ...flexRowSX, gap: 0.5 }}>
              <CommentOutlinedIcon fontSize='0.75rem' />
              <Typography component={Link} to={'#'} variant='body2' sx={{ textDecoration: 'none', color: 'text.primary' }}>
                {t('orderConfirmation.actions.whatsappHelp')}
              </Typography>
            </Box>

          </Paper>
        </Container>
      </Box>
    </>
  )
}