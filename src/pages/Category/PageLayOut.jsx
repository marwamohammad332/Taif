import { Box, Paper, Typography } from '@mui/material'
import React, { useState } from 'react'
import Fillter from './Fillter';
import Products from '../../component/Products/Products'
import { useTranslation } from 'react-i18next';

export default function PageLayOut({ currentCategory, categoryId  }) {
  const { t } = useTranslation();

  return (
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: 'minmax(0, 1fr)',
        md: 'minmax(0, 260px) minmax(0, 1fr)',
      },
      gap: { xs: 2, md: 3 },
      alignItems: 'start',
      width: '100%',
    }}>
      <Fillter />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
        <Paper sx={{ p: { xs: 2, md: 3 }, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <Typography variant='h5' sx={{ color: 'primary.main', fontSize: { xs: '1.15rem', sm: '1.35rem', md: '1.5rem' } }}>
            {t('ProductsbyCategory.Collection', { name: currentCategory?.name })}
          </Typography>
        </Paper>
        <Products
          categoryId={categoryId}
          limit={9}
          arrows
          columns={{
            xs: 'repeat(1, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
          }}
        />
      </Box>
    </Box>
  )
}