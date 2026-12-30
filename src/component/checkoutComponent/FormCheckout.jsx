import { Box, Checkbox, FormControl, FormControlLabel, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { checkoutSchema } from '../../Validation/authSchemas';
import Delivery from './delivery';
import PaymentMethod from './paymentMethod';


export default function FormCheckout({ paymentMethod, setPaymentMethod, zone, setZone, onSubmit }) {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(checkoutSchema),
    mode: "onChange",
  });
  const handleCheckoutSubmit = (data) => {
    const { saveAsDefault, ...form } = data;
    if (saveAsDefault) {
      const savedAddress = {
        ...form,
        zone,
      };
      localStorage.setItem("default_address", JSON.stringify(savedAddress));
    }

    onSubmit(form);
  };
  return (
    <>
      <Box component={"form"} id='checkoutForm' noValidate onSubmit={handleSubmit(handleCheckoutSubmit)}
        sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2.5, sm: 4 } }}>
        <Paper sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant='h7' sx={{ display: 'flex', alignItems: 'center', bgcolor: 'secondary.dark', px: 1.5, py: 0.8, borderRadius: 90 }}>
              1
            </Typography>
            <Typography variant='h5' sx={{ fontSize: { xs: '1.15rem', sm: '1.5rem' } }}>
              {t('checkout.form.contactTitle')}
            </Typography>
          </Box >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl sx={{ mt: 3 }}>
              <InputLabel shrink htmlFor={`email`}>
                {t('checkout.form.emailLabel')}
              </InputLabel>
              <TextField id={`email`} fullWidth placeholder={t('checkout.form.emailPlaceholder')} variant='outlined' size='small'
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message ? t(errors.email.message) :''}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'secondary.main', borderRadius: 1, p: { xs: 1, sm: 1.5 }, fontSize: '0.875rem',
                    '& fieldset': {
                      border: 'none',
                    }
                  }
                }} />
            </FormControl>
            <FormControl>
              <InputLabel shrink htmlFor={`phoneNumber`}>
                {t('checkout.form.phoneLabel')}
              </InputLabel>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, alignItems: { xs: 'stretch', sm: 'center' } }}>
                <Select
                  size="small"
                  defaultValue="+972"
                  {...register('countryCode')}
                  sx={{
                    width: { xs: '100%', sm: 170 },
                    height: 48,
                    backgroundColor: 'secondary.main', borderRadius: 1, p: 1.5, fontSize: '0.875rem',
                    '& fieldset': { border: 'none' },
                  }}
                >
                  <MenuItem value="+972">+972 (IL/PS)</MenuItem>
                  <MenuItem value="+970">+970 (PS)</MenuItem>
                </Select>

                <TextField
                  id="phoneNumber"
                  fullWidth
                  size="small"
                  placeholder={t('checkout.form.phonePlaceholder')}
                  {...register('phone')}
                  error={!!errors.phone}
                  helperText={errors.phone?.message ? t(errors.phone.message) :''}
                  sx={{
                    height: 48,

                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main',
                      borderRadius: 1,
                      fontSize: '0.875rem',
                      '& fieldset': { border: 'none' },
                    },
                  }}
                />
              </Box>
            </FormControl>
          </Box>
        </Paper>
        <Paper sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant='h7' sx={{ bgcolor: 'secondary.dark', px: 1.5, py: 0.8, borderRadius: 90 }}>
              2
            </Typography>
            <Typography variant='h5' sx={{ fontSize: { xs: '1.15rem', sm: '1.5rem' } }}>
              {t('checkout.form.shippingTitle')}
            </Typography>
          </Box >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl sx={{ mt: 3 }}>
              <InputLabel shrink htmlFor={`fullName`}>
                {t('checkout.form.fullNameLabel')}
              </InputLabel>
              <TextField id={`fullName`} fullWidth placeholder={t('checkout.form.fullNamePlaceholder')} variant='outlined' size='small'
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'secondary.main', borderRadius: 1, p: { xs: 1, sm: 1.5 }, fontSize: '0.875rem',
                    '& fieldset': {
                      border: 'none',
                    }
                  }
                }}  {...register('fullName')}
                error={!!errors.fullName}
                helperText={errors.fullName?.message ? t(errors.fullName.message) : ''} />
            </FormControl>
            <Box fullWidth sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 0, sm: 2 } }}>
              <FormControl fullWidth sx={{ mt: 3 }}>
                <InputLabel shrink htmlFor={`City`}>
                  {t('checkout.form.cityLabel')}
                </InputLabel>
                <TextField id={`City`} fullWidth placeholder={t('checkout.form.cityPlaceholder')} variant='outlined' size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main', borderRadius: 1, p: { xs: 1, sm: 1.5 }, fontSize: '0.875rem',
                      '& fieldset': {
                        border: 'none',
                      }
                    }
                  }} {...register('city')}
                  error={!!errors.city}
                  helperText={errors.city?.message ? t(errors.city.message) : ''} />
              </FormControl>
              <FormControl fullWidth sx={{ mt: 3 }}>
                <InputLabel shrink htmlFor={`Neighborhood`}>
                  {t('checkout.form.neighborhoodLabel')}
                </InputLabel>
                <TextField id={`Neighborhood`} fullWidth placeholder={t('checkout.form.neighborhoodPlaceholder')} variant='outlined' size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main', borderRadius: 1, p: { xs: 1, sm: 1.5 }, fontSize: '0.875rem',
                      '& fieldset': {
                        border: 'none',
                      }
                    }
                  }} {...register('neighborhood')}
                  error={!!errors.neighborhood}
                  helperText={errors.neighborhood?.message ? t(errors.neighborhood.message) : ''} />
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 0, sm: 2 } }}>
              <FormControl fullWidth sx={{ mt: 3 }}>
                <InputLabel shrink htmlFor={`Street`}>
                  {t('checkout.form.streetLabel')}
                </InputLabel>
                <TextField id={`Street`} fullWidth placeholder={t('checkout.form.streetPlaceholder')} variant='outlined' size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main', borderRadius: 1, p: { xs: 1, sm: 1.5 }, fontSize: '0.875rem',
                      '& fieldset': {
                        border: 'none',
                      }
                    }
                  }}  {...register('street')}
                  error={!!errors.street}
                  helperText={errors.street?.message ? t(errors.street.message) : ''} />
              </FormControl>
              <FormControl fullWidth sx={{ mt: 3 }}>
                <InputLabel shrink htmlFor={`Building`}>
                  {t('checkout.form.buildingLabel')}
                </InputLabel>
                <TextField id={`Building`} fullWidth placeholder={t('checkout.form.buildingPlaceholder')} variant='outlined' size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main', borderRadius: 1, p: { xs: 1, sm: 1.5 }, fontSize: '0.875rem',
                      '& fieldset': {
                        border: 'none',
                      }
                    }
                  }} />
              </FormControl>
            </Box>
            <FormControl sx={{ mt: 3 }}>
              <InputLabel shrink htmlFor={`Instructions`}>
                {t('checkout.form.instructionsLabel')}
              </InputLabel>
              <TextField id={`Instructions`} multiline rows={4} fullWidth placeholder={t('checkout.form.instructionsPlaceholder')} variant='outlined' size='small'
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'secondary.main', borderRadius: 1, p: { xs: 1, sm: 1.5 }, fontSize: '0.875rem',
                    '& fieldset': {
                      border: 'none',
                    }
                  }
                }} />
            </FormControl>
            <FormControlLabel control={<Checkbox  {...register("saveAsDefault") } />}
             label={<Typography sx={{fontSize: '0.875rem'}}>
              {t('checkout.form.saveAsDefault')}
            </Typography>}
             />
          </Box>
        </Paper>
        <Delivery zone={zone} setZone={setZone} />
        <PaymentMethod paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} />
      </Box>

    </>
  )
}