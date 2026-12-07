import { Box, Button, MenuItem, Paper, Select, TextField, Typography } from '@mui/material';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import ControlPointOutlinedIcon from '@mui/icons-material/ControlPointOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import { useTranslation } from 'react-i18next';

export default function DefaultDelivery({ savedAddress, addressForm, setAddressForm, openAdd, setOpenAdd }) {
  const { t } = useTranslation();

  const zoneInfo = {
    westbank: { label: t('profile.delivery.zones.westbank'), fee: '₪20' },
    jerusalem: { label: t('profile.delivery.zones.jerusalem'), fee: '₪30' },
    interior: { label: t('profile.delivery.zones.interior'), fee: '₪40' },
  };

  const selectedZone = zoneInfo[savedAddress?.zone] || zoneInfo.westbank;

  const fullAddress = [
    savedAddress?.street,
    savedAddress?.neighborhood,
    savedAddress?.city,
    savedAddress?.zone ? zoneInfo[savedAddress.zone]?.label || savedAddress.zone : '',
  ]
    .filter(Boolean)
    .join(', ');

  if (!savedAddress) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="body1" color="text.secondary">
          {t('profile.delivery.empty')}
        </Typography>
        <Button
          onClick={() => setOpenAdd(!openAdd)}
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
        >
          <ControlPointOutlinedIcon fontSize="small" />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {t('profile.delivery.addNew')}
          </Typography>
        </Button>

      {openAdd && (
        <Box
          sx={{
            p: 3,
            bgcolor: 'secondary.main',
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <TextField
            label={t('profile.delivery.form.city')}
            value={addressForm.city}
            onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
            size="small"
          />
          <TextField
            label={t('profile.delivery.form.neighborhood')}
            value={addressForm.neighborhood}
            onChange={(e) => setAddressForm({ ...addressForm, neighborhood: e.target.value })}
            size="small"
          />
          <TextField
            label={t('profile.delivery.form.street')}
            value={addressForm.street}
            onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
            size="small"
          />
          <Select
            value={addressForm.zone}
            onChange={(e) => setAddressForm({ ...addressForm, zone: e.target.value })}
            size="small"
          >
            <MenuItem value="westbank">{t('profile.delivery.form.zones.westbank')}</MenuItem>
            <MenuItem value="jerusalem">{t('profile.delivery.form.zones.jerusalem')}</MenuItem>
            <MenuItem value="interior">{t('profile.delivery.form.zones.interior')}</MenuItem>
          </Select>
        </Box>
      )}
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: { xs: 2, md: 4 }, display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              bgcolor: 'success.light',
              color: 'success.main',
              px: 1.2,
              py: 1.2,
              borderRadius: 1000,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <PlaceOutlinedIcon />
          </Box>
          <Box>
            <Typography variant="h5">
              {t('profile.delivery.title')}
            </Typography>
            <Typography sx={{ mt: 0.5 }} variant="body2">
              {t('profile.delivery.subtitle')}
            </Typography>
          </Box>
        </Box>

        <Button
          onClick={() => setOpenAdd(!openAdd)}
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
        >
          <ControlPointOutlinedIcon fontSize="small" />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {t('profile.delivery.addNew')}
          </Typography>
        </Button>
      </Box>

      {openAdd && (
        <Box
          sx={{
            p: 3,
            bgcolor: 'secondary.main',
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <TextField
            label={t('profile.delivery.form.city')}
            value={addressForm.city}
            onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
            size="small"
          />
          <TextField
            label={t('profile.delivery.form.neighborhood')}
            value={addressForm.neighborhood}
            onChange={(e) => setAddressForm({ ...addressForm, neighborhood: e.target.value })}
            size="small"
          />
          <TextField
            label={t('profile.delivery.form.street')}
            value={addressForm.street}
            onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
            size="small"
          />
          <Select
            value={addressForm.zone}
            onChange={(e) => setAddressForm({ ...addressForm, zone: e.target.value })}
            size="small"
          >
            <MenuItem value="westbank">{t('profile.delivery.form.zones.westbank')}</MenuItem>
            <MenuItem value="jerusalem">{t('profile.delivery.form.zones.jerusalem')}</MenuItem>
            <MenuItem value="interior">{t('profile.delivery.form.zones.interior')}</MenuItem>
          </Select>
        </Box>
      )}

      <Box
        sx={{
          py: 4,
          px: 3,
          bgcolor: 'secondary.main',
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography
            variant="body2"
            sx={{
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              borderRadius: 1,
              px: 1,
              py: 0.5,
            }}
          >
            {t('profile.delivery.primaryHome')}
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 600 }}>
            {t('profile.delivery.residenceSuffix', { city: savedAddress.city })}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 2,
            justifyContent: { lg: 'space-between' },
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="body2">
              {t('profile.delivery.streetLabel')}
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              {fullAddress}
            </Typography>
            <Typography variant="body2">
              {t('profile.delivery.postalCode')}
            </Typography>
          </Box>

          <Box
            sx={{
              width: { xs: '100%', md: '30%' },
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              bgcolor: 'background.default',
              p: 1,
              borderRadius: 2,
            }}
          >
            <Typography variant="body2">
              {t('profile.delivery.shipping.label')}
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {t('profile.delivery.shipping.rate', {
                zone: selectedZone.label,
                fee: selectedZone.fee,
              })}
            </Typography>
            <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AccessTimeOutlinedIcon sx={{ fontSize: '0.688rem' }} />
              <Typography variant="body2">
                {t('profile.delivery.shipping.eta')}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
}