import React from 'react'
import { Alert, Box, CircularProgress } from '@mui/material';
import ProductCard from './ProductCard';
import useProductsByCategory from '../../hooks/useProductsByCategory'



export default function Products({categoryId, limit }) {
    const {data,isPending,isError ,error} = useProductsByCategory(categoryId);
    if (isPending) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
            <CircularProgress />
        </Box>
        if (isError){
             console.log(error);
            return <Alert severity='error' >{t('products.loadError')}</Alert>}
    
  return (
    <>
    <Box sx={{
        display:'grid',
        gridTemplateColumns:{
            xs:'repeat(2,1fr)',
            sm:'repeat(3,1fr)',
            md:'repeat(4,1fr)',
        },
        gap: { xs: 1, sm: 2,md:3 },
        textDecoration: 'none',
    }}>
       {data.slice(0, limit).map((product) =>(
            <ProductCard key={product.id} product={product} />
        ))}

    </Box>
    </>
  )
}
