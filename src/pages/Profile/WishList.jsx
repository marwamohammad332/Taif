import React from 'react';
import useWishlist from '../../hooks/wishlist/useWishlist';
import { Alert, Badge, Box, Button, Paper, Typography } from '@mui/material';
import ProductCard from '../../component/Products/ProductCard';
import { useTranslation } from 'react-i18next';
import styled from '@emotion/styled';
import useClearWishlist from '../../hooks/wishlist/useClearWishlist';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { toast } from 'sonner';

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#44b700',
    color: '#44b700',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

export default function WishList() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useWishlist();
  const { mutate: clearWishlist, isPending: isClearing } = useClearWishlist();
  const skeletonCount = 3;

  if (isError) return <Alert severity="error">{t('wishlist.loadError')}</Alert>;

  const list = Array.isArray(data) ? data : [];
  const count = list.length;

  const handleClear = () => {
    clearWishlist(undefined, {
      onSuccess: () => {
        toast.success(t('wishlist.cleared'));
      },
      onError: () => {
        toast.error(t('wishlist.clearError'));
      },
    });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, md: 3.5 }, minWidth: 0 }}>
      <Paper
        sx={{
          p: { xs: 2, md: 3 },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
          borderRadius: 3,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="h4"
            sx={{ fontSize: { xs: '1.25rem', sm: '1.6rem', md: '2.125rem' }, lineHeight: 1.4 }}
          >
            {t('wishlist.savedItems')}
          </Typography>

          <Box
            component="span"
            sx={{
              display: 'inline-block',
              mt: 1,
              px: { xs: 1.25, sm: 1.5 },
              py: 0.5,
              borderRadius: 999,
              bgcolor: 'success.light',
              color: 'success.main',
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
              fontWeight: 600,
              lineHeight: 1.2,
            }}
          >
            {count} {count === 1 ? t('wishlist.item') : t('wishlist.items')}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
          <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
            {t('profile.orders.updatedJustNow')}
          </Typography>
          <StyledBadge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            variant="dot"
          />
        </Box>
      </Paper>

      <Button
        startIcon={<DeleteOutlinedIcon />}
        disabled={isPending || count === 0 || isClearing}
        onClick={handleClear}
        sx={{
          alignSelf: 'flex-end',
          borderRadius: 999,
          textTransform: 'none',
          px: 2.5,
          color: 'warning.clear',
        }}
      >
        {isClearing ? t('common.loading') : t('wishlist.clear')}
      </Button>

      {!isPending && count === 0 ? (
        <Alert severity="info">{t('wishlist.empty')}</Alert>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: { xs: 1.5, sm: 2, md: 2.5 },
          }}
        >
          {(isPending ? Array.from({ length: skeletonCount }) : list).map((item, index) => (
            <ProductCard
              key={index}
              product={
                item
                  ? { ...item, id: item.productId, isInWishlist: true }
                  : undefined
              }
            />
          ))}
        </Box>
      )}
    </Box>
  );
}