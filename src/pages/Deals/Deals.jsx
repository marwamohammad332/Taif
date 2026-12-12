import React from 'react'
import useDeals from '../../hooks/useDeals';
import { useTranslation } from 'react-i18next';
import { Alert, Box, CircularProgress, Container, Typography } from '@mui/material';
import ProductCard from '../../component/Products/ProductCard';


export default function Deals() {
    const { isPending, isError, data } = useDeals();
            const { t } = useTranslation();
            if (isPending) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
                <CircularProgress />
            </Box>
            if (isError) return <Alert severity='error' >{t('deals.failedToLoad')}</Alert>
        
  return (
    <Container sx={{ py: { xs: 2.5, sm: 3, md: 5 }, px: { xs: 1.5, sm: 3 } }}>
                <Box sx={{ mb: { xs: 3, md: 6 } }}>
                    <Typography variant='h4' sx={{
                        color: 'primary.main', fontSize: { xs: '1.65rem', sm: '2.25rem', md: '3rem' },
                    }}>
                        {t('deals.title')}
                    </Typography>
                </Box>
                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(2, minmax(0, 1fr))',
                        sm: 'repeat(3, minmax(0, 1fr))',
                        md: 'repeat(4, minmax(0, 1fr))',
                    },
                    gap: { xs: 1.5, sm: 2.5, md: 3 },
                }}>
                    {data.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </Box>
    
    
            </Container >
  )
}
