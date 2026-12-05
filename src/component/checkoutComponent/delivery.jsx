
import { Box,  FormLabel,  Paper, Radio, RadioGroup, Typography } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import React from 'react';
export default function Delivery({zone, setZone}) {
    const id = React.useId();
  return (
     <Paper sx={{ p: 4 }}>
          <FormLabel component="legend" id={`${id}-label`} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant='h7' sx={{ bgcolor: 'secondary.dark', px: 1.5,py:0.8, borderRadius: 90 }}>
              3
            </Typography>
            <Typography variant='h5'>
              Delivery Zone Selector
            </Typography>
          </FormLabel >
          <RadioGroup
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            sx={{mt:3, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
            <Box
              component="label"
              sx={{
                cursor: 'pointer', p: 2, borderRadius: 3, display: 'flex', flexDirection: 'column', gap: 1,
                bgcolor: zone === 'westbank' ? 'secondary.darker' : 'secondary.main',
                border: '2px solid',
                borderColor: zone === 'westbank' ? 'primary.main' : 'divider',
              }}
            >
              <Radio value="westbank" sx={{ display: 'none' }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography fontWeight={700}>West Bank</Typography>
                {zone === 'westbank' && <CheckCircleIcon color="primary" fontSize="small" />}
              </Box>
              <Typography variant="h5">₪20</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTimeIcon sx={{ fontSize: 14 }} />
                <Typography variant="body2">2-3 Business Days</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Ramallah, Nablus, Hebron, Jenin & suburbs
              </Typography>
            </Box>
            <Box
              component="label"
              sx={{
                cursor: 'pointer', p: 2, borderRadius: 3, display: 'flex', flexDirection: 'column', gap: 1,
                bgcolor: zone === 'jerusalem' ? 'secondary.darker' : 'secondary.main',
                border: '2px solid',
                borderColor: zone === 'jerusalem' ? 'primary.main' : 'divider',
              }}
            >
              <Radio value="jerusalem" sx={{ display: 'none' }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography fontWeight={700}>Jerusalem</Typography>
                {zone === 'jerusalem' && <CheckCircleIcon color="primary" fontSize="small" />}
              </Box>
              <Typography variant="h5">₪30</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTimeIcon sx={{ fontSize: 14 }} />
                <Typography variant="body2">3-4 Business Days</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                East Jerusalem, Shu'fat, Beit Hanina & surrounding areas
              </Typography>
            </Box>
            <Box
              component="label"
              sx={{
                cursor: 'pointer', p: 2, borderRadius: 3, display: 'flex', flexDirection: 'column', gap: 1,
                bgcolor: zone === 'inside48' ? 'secondary.darker' : 'secondary.main',
                border: '2px solid',
                borderColor: zone === 'inside48' ? 'primary.main' : 'divider',
              }}
            >
              <Radio value="inside48" sx={{ display: 'none' }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography fontWeight={700}>Inside (48)</Typography>
                {zone === 'inside48' && <CheckCircleIcon color="primary" fontSize="small" />}
              </Box>
              <Typography variant="h5">₪70</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTimeIcon sx={{ fontSize: 14 }} />
                <Typography variant="body2">4-5 Business Days</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Galilee, Triangle, Center & Negev regions
              </Typography>
            </Box>
          </RadioGroup>
        </Paper>
  )
}
