import { Box, Container, Typography } from '@mui/material'
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import React from 'react'
import CategoryCard from '../CategoryCard';
import Categories from '../Categories';
import { useTranslation } from 'react-i18next';

export default function CategoriesSection() {
    const { t } = useTranslation();
    return (
        <>
                <Container sx={{
                    py: { xs: 3, sm: 4 },
                    px: { xs: 2, sm: 3 }
                }}>
                    <Box sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', md: 'flex-end' },
                        gap: { xs: 1.5, md: 2 },
                        mb: 3,
                    }}>
                        <Box sx={{}}>
                            <Box sx={{display:'flex',alignItems:'center',gap:0.5}}>
                                <CategoryOutlinedIcon sx={{fontSize: { xs: '0.75rem' }}} />
                                <Typography variant='body2'>
                                    {t('home.categories.badge')}
                                </Typography>
                            </Box>
                            <Typography variant='h3' sx={{
                                color: 'primary.main',fontSize: { xs: '1.3rem', sm: '1.5rem', md: '2rem' }}}>
                                {t('home.categories.title')}
                            </Typography>
                        </Box>
                        <Box sx={{
                            justifyContent: 'end',width: { xs: '100%', md: '40%' } }}>
                            <Typography variant='body2' sx={{}}>
                                {t('home.categories.description')}
                            </Typography>
                        </Box>
                    </Box>
                    <Categories layout="flex">
                        {(category) => (
                            <Box
                                sx={{
                                    flexShrink: 0,
                                    width: { xs: 170, sm: 210, md: 240 },
                                    overflow: 'hidden',
                                    borderRadius: 3,
                                }}
                            >
                                <CategoryCard key={category.id} category={category} />
                            </Box>
                        )}
                    </Categories>
                </Container >
        </>
    )
}
