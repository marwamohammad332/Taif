import { Box, Container, Typography } from '@mui/material'
import React from 'react'
import Categories from '../../component/Categories'
import CategoryCard from '../../component/CategoryCard'
import { useTranslation } from 'react-i18next'

export default function CategoriesPage() {
  const { t } = useTranslation()
  return (
    <>
      <Container sx={{ py: { xs: 2.5, sm: 3, md: 5 }, px: { xs: 1.5, sm: 3 } }}>
        <Box sx={{ mb: { xs: 3, md: 6 } }}>
          <Typography variant='h4' sx={{
            color: 'primary.main', fontSize: { xs: '1.65rem', sm: '2.25rem', md: '3rem' },
          }}>
            {t('home.categories.title')}
          </Typography>
        </Box>
        <Categories layout="grid" skeletonCount={14}>
          {(category, index) => (
            <CategoryCard
              key={index}
              category={category}
            />
          )}
        </Categories>
      </Container >
    </>
  )
}
