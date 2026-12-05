import { Box, Checkbox, FormControl, FormControlLabel, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { checkoutSchema } from '../../Validation/authSchemas';
import Delivery from './delivery';
import PaymentMethod from './paymentMethod';


export default function FormCheckout({ paymentMethod, setPaymentMethod, zone, setZone, onSubmit }) {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm({
    resolver: yupResolver(checkoutSchema),
    mode: "onChange",
  });
  const handleCheckoutSubmit = (formData) => {
    const { saveAsDefault, ...addressPayload } = formData;

    if (saveAsDefault) {
      const savedAddress = {
        ...addressPayload,
        zone,
      };
      localStorage.setItem("default_address", JSON.stringify(savedAddress));
    }

    onSubmit(addressPayload);
  };
  return (
    <>
      <Box component={"form"} id='checkoutForm' noValidate onSubmit={handleSubmit(handleCheckoutSubmit)}
        sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Paper sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant='h7' sx={{display:'flex',alignItems:'center', bgcolor: 'secondary.dark', px: 1.5,py:0.8, borderRadius: 90 }}>
              1
            </Typography>
            <Typography variant='h5'>
              Contact Information
            </Typography>
          </Box >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl sx={{ mt: 3 }}>
              <InputLabel shrink htmlFor={`email`}>
                Email Address *
              </InputLabel>
              <TextField id={`email`} fullWidth placeholder='e.g. layla@example.com' variant='outlined' size='small'
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'secondary.main', borderRadius: 1, p: 1.5, fontSize: '0.875rem',
                    '& fieldset': {
                      border: 'none',
                    }
                  }
                }} />
            </FormControl>
            <FormControl>
              <InputLabel shrink htmlFor={`phoneNumber`}>
                Phone Number (WhatsApp Active) *
              </InputLabel>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <Select
                  size="small"
                  defaultValue="+972"
                  {...register('countryCode')}
                  sx={{
                    width: 170,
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
                  placeholder="59 842 1930"
                  {...register('phone')}
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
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
        <Paper sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant='h7' sx={{ bgcolor: 'secondary.dark',px: 1.5,py:0.8, borderRadius: 90 }}>
              2
            </Typography>
            <Typography variant='h5'>
              Shipping & Delivery Address
            </Typography>
          </Box >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl sx={{ mt: 3 }}>
              <InputLabel shrink htmlFor={`fullName`}>
                Full Recipient Name *
              </InputLabel>
              <TextField id={`fullName`} fullWidth placeholder='Leila Khalil' variant='outlined' size='small'
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'secondary.main', borderRadius: 1, p: 1.5, fontSize: '0.875rem',
                    '& fieldset': {
                      border: 'none',
                    }
                  }
                }}  {...register('fullName')}
                error={!!errors.fullName}
                helperText={errors.fullName?.message} />
            </FormControl>
            <Box fullWidth sx={{ display: 'flex', gap: 2 }}>
              <FormControl fullWidth sx={{ mt: 3 }}>
                <InputLabel shrink htmlFor={`City`}>
                  City / Town *
                </InputLabel>
                <TextField id={`City`} fullWidth placeholder='Ramallah ' variant='outlined' size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main', borderRadius: 1, p: 1.5, fontSize: '0.875rem',
                      '& fieldset': {
                        border: 'none',
                      }
                    }
                  }} {...register('city')}
                  error={!!errors.city}
                  helperText={errors.city?.message} />
              </FormControl>
              <FormControl fullWidth sx={{ mt: 3 }}>
                <InputLabel shrink htmlFor={`Neighborhood`}>
                  Neighborhood / District *
                </InputLabel>
                <TextField id={`Neighborhood`} fullWidth placeholder=' Al-Masyoun' variant='outlined' size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main', borderRadius: 1, p: 1.5, fontSize: '0.875rem',
                      '& fieldset': {
                        border: 'none',
                      }
                    }
                  }} {...register('neighborhood')}
                  error={!!errors.neighborhood}
                  helperText={errors.neighborhood?.message} />
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl fullWidth sx={{ mt: 3 }}>
                <InputLabel shrink htmlFor={`Street`}>
                  Street Address & Landmark *
                </InputLabel>
                <TextField id={`Street`} fullWidth placeholder='Al-Kindi Street, Near Ramallah Cultural Palace ' variant='outlined' size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main', borderRadius: 1, p: 1.5, fontSize: '0.875rem',
                      '& fieldset': {
                        border: 'none',
                      }
                    }
                  }}  {...register('street')}
                  error={!!errors.street}
                  helperText={errors.street?.message} />
              </FormControl>
              <FormControl fullWidth sx={{ mt: 3 }}>
                <InputLabel shrink htmlFor={`Building`}>
                  Building
                </InputLabel>
                <TextField id={`Building`} fullWidth placeholder='Al-Safwa Bldg' variant='outlined' size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'secondary.main', borderRadius: 1, p: 1.5, fontSize: '0.875rem',
                      '& fieldset': {
                        border: 'none',
                      }
                    }
                  }} />
              </FormControl>
            </Box>
            <FormControl sx={{ mt: 3 }}>
              <InputLabel shrink htmlFor={`Instructions`}>
                Special Delivery Instructions (Optional)
              </InputLabel>
              <TextField id={`Instructions`} multiline rows={4} fullWidth placeholder='e.g., Ring buzzer twice or leave with ground floor reception if unavailable.' variant='outlined' size='small'
                sx={{
                  '& .MuiOutlinedInput-root': {
                     backgroundColor: 'secondary.main', borderRadius: 1, p: 1.5, fontSize: '0.875rem',
                    '& fieldset': {
                      border: 'none',
                    }
                  }
                }} />
            </FormControl>
            <FormControlLabel control={<Checkbox {...register("saveAsDefault")} />} label='set as default delivery address' />
          </Box>
        </Paper>
        <Delivery zone={zone} setZone={setZone} />
        <PaymentMethod paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} />
      </Box>

    </>
  )
}
