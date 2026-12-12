import React, { useState } from 'react'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'secondary.main',
    borderRadius: 3,
    p: { xs: 1, sm: 1.5 },
    fontSize: '0.875rem',
    '& fieldset': { border: 1, borderColor: 'secondary.dark' },
  },
};

export default function SendInquiry() {
     const { t } = useTranslation();
  const [department, setDepartment] = useState('');

  return (
    <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
      <Box>
        <Typography variant="h5" sx={{ color: 'primary.main',lineHeight:1.5, fontSize: { xs: '1.15rem', md: '1.5rem' } }}>
          {t('home.getInTouch.form.title')}
        </Typography>
        <Typography variant="body2">
            {t('home.getInTouch.form.subtitle')}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
          <FormControl fullWidth>
            <InputLabel shrink htmlFor="Name">{t('home.getInTouch.form.fullName')}</InputLabel>
            <TextField id="Name" fullWidth placeholder={t('home.getInTouch.form.fullNamePlaceholder')} size="small" sx={{ mt: 3, ...fieldSx }} />
          </FormControl>
          <FormControl fullWidth>
            <InputLabel shrink htmlFor="phoneNum">{t('home.getInTouch.form.phone')}</InputLabel>
            <TextField id="phoneNum" fullWidth placeholder={t('home.getInTouch.form.phonePlaceholder')} size="small" sx={{ mt: 3, ...fieldSx }} />
          </FormControl>
        </Box>

        <FormControl fullWidth>
          <InputLabel shrink htmlFor="Inquiry">{t('home.getInTouch.form.department')}</InputLabel>
          <Select
            id="Inquiry"
            size="small"
            displayEmpty
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            sx={{
              mt: 3,
              backgroundColor: 'secondary.main',
              borderRadius: 3,
              p: { xs: 1, sm: 1.5 },
              fontSize: '0.875rem',
              '& .MuiOutlinedInput-notchedOutline': { border: 1, borderColor: 'secondary.dark' },
              '& .MuiSelect-select': { p: 0 },
            }}
          >
            <MenuItem value="" disabled>{t('home.getInTouch.form.departmentPlaceholder')}</MenuItem>
            <MenuItem value="tracking">{t('home.getInTouch.form.tracking')}</MenuItem>
            <MenuItem value="sizing">{t('home.getInTouch.form.sizing')}</MenuItem>
            <MenuItem value="Customer">{t('home.getInTouch.form.support')}</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel shrink htmlFor="Instructions">{t('home.getInTouch.form.message')}</InputLabel>
          <TextField
            id="Instructions"
            multiline
            rows={4}
            fullWidth
            placeholder={t('home.getInTouch.form.messagePlaceholder')}
            size="small"
            sx={{ mt: 3, ...fieldSx, '& .MuiOutlinedInput-root': { ...fieldSx['& .MuiOutlinedInput-root'], borderRadius: 2 } }}
          />
        </FormControl>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <LockOutlinedIcon sx={{ fontSize: '1rem' }} />
            <Typography variant="body2">
                {t('home.getInTouch.form.privacy')}
            </Typography>
          </Box>
          <Button
            variant="contained"
            endIcon={<SendOutlinedIcon />}
            sx={{ fontSize: '0.875rem', py: { xs: 1.25, sm: 2 }, px: 4 }}>
            {t('home.getInTouch.form.send')}
          </Button>
        </Box>
      </Box>
    </Paper>
  )
}