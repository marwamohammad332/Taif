import { Box, FormLabel, Paper, Radio, RadioGroup, Typography } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Delivery({ zone, setZone }) {
  const { t } = useTranslation();
  const id = React.useId();

  return (
    <Paper sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
      <FormLabel component="legend" id={`${id}-label`} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant='h7' sx={{ bgcolor: 'secondary.dark', px: 1.5, py: 0.8, borderRadius: 90 }}>
          3
        </Typography>
        <Typography variant='h5' sx={{ fontSize: { xs: '1.15rem', sm: '1.5rem' } }}>
          {t('checkout.delivery.title')}
        </Typography>
      </FormLabel>

      <RadioGroup
        aria-labelledby={`${id}-label`}
        value={zone}
        onChange={(e) => setZone(e.target.value)}
        sx={{
          mt: { xs: 2, sm: 3 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          gap: { xs: 1.5, sm: 2 },
        }}
      >
        <Box
          component="label"
          sx={{
            cursor: 'pointer',
            p: { xs: 1.75, sm: 2 },
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            bgcolor: zone === 'westbank' ? 'secondary.darker' : 'secondary.main',
            border: '2px solid',
            borderColor: zone === 'westbank' ? 'primary.main' : 'divider',
          }}
        >
          <Radio value="westbank" sx={{ display: 'none' }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography fontWeight={700}>{t('checkout.delivery.zones.westbank.label')}</Typography>
            {zone === 'westbank' && <CheckCircleIcon color="primary" fontSize="small" />}
          </Box>
          <Typography variant="h5" sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
            {t('checkout.delivery.zones.westbank.fee')}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTimeIcon sx={{ fontSize: 14 }} />
            <Typography variant="body2">{t('checkout.delivery.zones.westbank.eta')}</Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            {t('checkout.delivery.zones.westbank.areas')}
          </Typography>
        </Box>

        <Box
          component="label"
          sx={{
            cursor: 'pointer',
            p: { xs: 1.75, sm: 2 },
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            bgcolor: zone === 'jerusalem' ? 'secondary.darker' : 'secondary.main',
            border: '2px solid',
            borderColor: zone === 'jerusalem' ? 'primary.main' : 'divider',
          }}
        >
          <Radio value="jerusalem" sx={{ display: 'none' }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography fontWeight={700}>{t('checkout.delivery.zones.jerusalem.label')}</Typography>
            {zone === 'jerusalem' && <CheckCircleIcon color="primary" fontSize="small" />}
          </Box>
          <Typography variant="h5" sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
            {t('checkout.delivery.zones.jerusalem.fee')}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTimeIcon sx={{ fontSize: 14 }} />
            <Typography variant="body2">{t('checkout.delivery.zones.jerusalem.eta')}</Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            {t('checkout.delivery.zones.jerusalem.areas')}
          </Typography>
        </Box>

        <Box
          component="label"
          sx={{
            cursor: 'pointer',
            p: { xs: 1.75, sm: 2 },
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            bgcolor: zone === 'inside48' ? 'secondary.darker' : 'secondary.main',
            border: '2px solid',
            borderColor: zone === 'inside48' ? 'primary.main' : 'divider',
          }}
        >
          <Radio value="inside48" sx={{ display: 'none' }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography fontWeight={700}>{t('checkout.delivery.zones.inside48.label')}</Typography>
            {zone === 'inside48' && <CheckCircleIcon color="primary" fontSize="small" />}
          </Box>
          <Typography variant="h5" sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
            {t('checkout.delivery.zones.inside48.fee')}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTimeIcon sx={{ fontSize: 14 }} />
            <Typography variant="body2">{t('checkout.delivery.zones.inside48.eta')}</Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            {t('checkout.delivery.zones.inside48.areas')}
          </Typography>
        </Box>
      </RadioGroup>
    </Paper>
  )
}