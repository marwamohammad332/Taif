import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material'
import React from 'react'
import DeleteSweepOutlinedIcon from '@mui/icons-material/DeleteSweepOutlined';
import useClearCart from '../../hooks/useClearCart';
import useCart from '../../hooks/useCart';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

export default function HeaderBar() {
    const { t } = useTranslation();
    const { mutate: clearCart } = useClearCart();
    const { data, isPending, isError } = useCart();

    const handleClearCart = () => {
        clearCart(undefined, {
            onSuccess: () => {
                toast.success(t('cart.header.cleared'));
            },
            onError: () => {
                toast.error(t('cart.header.clearFailed'));
            },
        });
    };
    if (isPending) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                <CircularProgress />
            </Box>
        );
    }
    if (isError) {
        return <Alert severity="error">{t('cart.layout.failedToLoad')}</Alert>;
    }
    const itemsCount = data.items.reduce((sum, item) => sum + item.count, 0);

    return (
        <>
            <Box sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: { xs: 1, sm: 2 },
                mb: 2,
            }}>
                <Box sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: { xs: 1, sm: 2 },
                    minWidth: 0,
                }}>
                    <Typography variant='h3'sx={{ fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }} >
                        {t('cart.header.title')}
                    </Typography>
                    <Typography variant='body2' sx={{
                        borderRadius: 90,
                        bgcolor: 'success.light',
                        color: 'success.main',
                        py: 0.5,
                        px: 1.25,
                    }}>
                        {itemsCount} {itemsCount === 1 ? t('cart.header.item') : t('cart.header.items')}
                    </Typography>
                </Box>
                <Box>
                    <Button onClick={handleClearCart} startIcon={<DeleteSweepOutlinedIcon />} sx={{
                    color: 'warning.clear',
                    width: { xs: '100%', sm: 'auto' },
                    justifyContent: { xs: 'flex-start', sm: 'center' },
                }}>

                        <Typography variant='body2'>
                            {t('cart.header.clearCart')}
                        </Typography>

                    </Button>
                </Box>
            </Box>
        </>
    )
}
