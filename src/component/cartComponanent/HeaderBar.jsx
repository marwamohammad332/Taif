import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material'
import React from 'react'
import DeleteSweepOutlinedIcon from '@mui/icons-material/DeleteSweepOutlined';
import useClearCart from '../../hooks/useClearCart';
import useCart from '../../hooks/useCart';

export default function HeaderBar() {
    const { mutate: clearCart } = useClearCart();
    const { data, isPending, isError } = useCart();
 
    const handleClearCart = () => {
        clearCart(), {
            onSuccess: () => {
                toast.success('Cart was cleared');
            },
            onError: () => {
                toast.error('Failed to clear cart');
            }
        }
    }
 if (isPending){
         return <CircularProgress />
      }
      if(isError){
          return<Alert severity='error'>Failed to load cart items</Alert>
      }
    return (
        <>
            <Box sx={{
                display: 'flex',flexWrap:'wrap',gap:2,
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <Box sx={{
                    display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'space-between',
                    mb: 2
                }}>
                    <Typography variant='h3' sx={{

                    }}>
                        Your Shopping Cart
                    </Typography>
                    <Typography variant='body2' sx={{
                        borderRadius: 90, bgcolor: 'success.light', color: 'success.main',
                        py: 0.5, px: 1.25
                    }}>
                        {data.items.reduce((sum, item) => sum + item.count, 0)} Items
                    </Typography>
                </Box>
                <Box>
                    <Button onClick={handleClearCart} sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        color: 'warning.clear'
                    }}>
                        <DeleteSweepOutlinedIcon />
                        <span>
                            Clear cart
                        </span>

                    </Button>
                </Box>
            </Box>
        </>
    )
}
