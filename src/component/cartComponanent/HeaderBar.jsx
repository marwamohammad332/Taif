import { Box, Button, Skeleton, Typography } from '@mui/material'; import React from 'react'; import DeleteSweepOutlinedIcon from '@mui/icons-material/DeleteSweepOutlined'; import useClearCart from '../../hooks/useClearCart'; import useCart from '../../hooks/useCart'; import { useTranslation } from 'react-i18next'; import { toast } from 'sonner';

export default function HeaderBar() {
    const { t } = useTranslation();
    const { mutate: clearCart, isPending: isClearing } = useClearCart();
    const { data, isPending } = useCart();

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

    const items = Array.isArray(data?.items) ? data.items : [];
    const itemsCount = items.reduce((sum, item) => sum + (item.count || 0), 0);

    return (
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
                <Typography variant="h3" sx={{ fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }}>
                    {t('cart.header.title')}
                </Typography>

                {isPending ? (
                    <Skeleton variant="rounded" width={72} height={28} sx={{ borderRadius: 90 }} />
                ) : (
                    <Typography variant="body2" sx={{
                        borderRadius: 90,
                        bgcolor: 'success.light',
                        color: 'success.main',
                        py: 0.5,
                        px: 1.25,
                    }}>
                        {itemsCount} {itemsCount === 1 ? t('cart.header.item') : t('cart.header.items')}
                    </Typography>
                )}
            </Box>

            <Box>
                <Button
                    onClick={handleClearCart}
                    disabled={isPending || isClearing || itemsCount === 0}
                    startIcon={<DeleteSweepOutlinedIcon />}
                    sx={{
                        color: 'warning.clear',
                        width: { xs: '100%', sm: 'auto' },
                        justifyContent: { xs: 'flex-start', sm: 'center' },
                    }}
                >
                    <Typography variant="body2">
                        {isClearing ? t('common.loading') : t('cart.header.clearCart')}
                    </Typography>
                </Button>
            </Box>
        </Box>
    );
}