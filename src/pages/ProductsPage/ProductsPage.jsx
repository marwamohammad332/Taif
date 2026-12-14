import { Alert, Box, CircularProgress, Container, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import useProducts from '../../hooks/useProducts'
import ProductCard from '../../component/Products/ProductCard';

export default function ProductsPage() {
    const { data, isPending, isError, error } = useProducts();
    const { t } = useTranslation()
     if (isPending) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
            <CircularProgress />
        </Box>
        if (isError) {
            console.log(error);
            return <Alert severity='error' >{t('products.loadError')}</Alert>
        }
    return (
        <Container sx={{ py: { xs: 2.5, sm: 3, md: 5 }, px: { xs: 1.5, sm: 3 } }}>
            <Box sx={{ mb: { xs: 3, md: 6 } }}>
                <Typography variant='h4' sx={{
                    color: 'primary.main', fontSize: { xs: '1.65rem', sm: '2.25rem', md: '3rem' },
                }}>
                    All Products
                </Typography>
            </Box>
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: 'repeat(2,1fr)', sm: 'repeat(3,1fr)', md: 'repeat(4,1fr)'
                },
                gap: { xs: 1, sm: 2, md: 3 }
            }}>
                {data.map((product)=>(
                    <ProductCard key={product.id} product={product} />
                ))}
            </Box>

        </Container >
    )
}
