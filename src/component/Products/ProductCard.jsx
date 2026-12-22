import { Box, Button, Card, CardActionArea, CardContent, CardMedia, Chip, Rating, Typography, IconButton, Skeleton } from '@mui/material';
import React from 'react';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import StarIcon from '@mui/icons-material/Star';
import { Link } from 'react-router';
import useAddToCart from '../../hooks/useAddToCart';
import { useAuthStore } from '../../store/useAuthStore';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import useToggleWishlist from '../../hooks/wishlist/useToggleWishlist';
import useWishlist from '../../hooks/wishlist/useWishlist';

export default function ProductCard({ product }) {
  const token = useAuthStore((state) => state.token);
  const { mutate: addToCart, isPending: addToCartPending } = useAddToCart();
  const { mutate: toggleWishlist, isPending: wishlistPending } = useToggleWishlist();
  const { data: wishlistData } = useWishlist();
  const { t } = useTranslation();

  
  if (!product) {
    return (
      <Card
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          borderRadius: 3,
          p: { xs: 1, sm: 1.5, md: 2 },
          boxShadow: 1,
          backgroundColor: 'navBackground.main',
        }}
      >
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            width: '100%',
            height:350,
            aspectRatio: '1 / 1',
            borderRadius: 2,
          }}
        />
      </Card>
    );
  }
  const wishlistIds = wishlistData?.map((item) => item.productId) ?? [];
  const isInWishlist = product.isInWishlist || wishlistIds.includes(product.id);
  const hasDiscount = product.discount > 0;

  const handeleAddToCart = () => {
    if (!token) {
      toast.warning(t('products.loginRequired'));
      return;
    }
    addToCart(product.id, {
      onSuccess: () => {
        toast.success(t('products.addedSuccess'));
      },
      onError: () => {
        toast.error(t('products.addError'));
      },
    });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!token) {
      toast.warning(t('products.loginRequired'));
      return;
    }

    toggleWishlist(product.id, {
      onSuccess: () => {
        toast.success(
          isInWishlist ? t('wishlist.removedSuccess') : t('wishlist.addedSuccess')
        );
      },
      onError: (err) => {
        toast.error( t('wishlist.toggleError'));
      },
    });
  };

  return (
    <Card
      sx={{
        '&:hover': { transform: 'scale(1.05)' },
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.3s',
        height: '100%',
        borderRadius: 3,
        p: { xs: 1, sm: 1.5, md: 2 },
        boxShadow: 1,
        backgroundColor: 'navBackground.main',
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <Box component={Link} to={`/Products/${product.id}`} sx={{ display: 'block' }}>
          <CardMedia
            component="img"
            image={product.image}
            alt={product.name}
            sx={(theme) => ({
              aspectRatio: '1 / 1',
              objectFit: 'cover',
              borderRadius: 2,
              filter: theme.palette.mode === 'dark' ? 'brightness(0.7)' : 'none',
            })}
          />
        </Box>

        <IconButton
          onClick={handleToggleWishlist}
          disabled={wishlistPending}
          aria-label="toggle wishlist"
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            insetInlineStart: 8,
            bgcolor: 'white.light',
            color: isInWishlist ? 'primary.main' : 'text.primary',
            backdropFilter: 'blur(6px)',
            transition: 'transform 0.2s ease, background-color 0.2s ease, color 0.2s ease',
            '&:hover': {
              bgcolor: 'white.main',
              transform: 'scale(1.1)',
              color: 'primary.main',
            },
          }}
        >
          {isInWishlist ? (
            <FavoriteIcon fontSize="small" />
          ) : (
            <FavoriteBorderIcon fontSize="small" />
          )}
        </IconButton>

        {product.discount > 0 && (
          <Chip
            label={`-${product.discount}%`}
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              fontWeight: 'bold',
              bgcolor: 'warning.light',
              color: 'warning.dark',
            }}
          />
        )}
      </Box>

      <CardActionArea
        component={Link}
        to={`/Products/${product.id}`}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <CardContent
          sx={{
            flexGrow: 1,
            p: { xs: 1, sm: 1.5 },
            display: 'flex',
            flexDirection: 'column',
            gap: 0.5,
          }}
        >
          <Typography
            sx={{
              color: 'primary.darker',
              fontSize: { xs: '0.85rem', sm: '1rem' },
            }}
          >
            {product.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Rating
              value={product.rate}
              precision={0.5}
              readOnly
              size="small"
              emptyIcon={<StarIcon style={{ opacity: 0.35 }} fontSize="inherit" />}
            />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              {Number(product.rate || 0).toFixed(1)}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>

      <Box
        sx={{
          display: 'flex',
          
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          px: { xs: 1, sm: 1.5 },
          pt: 0.5,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0, gap: 0.1,height:50 }}>
          <Typography
            variant="h6"
            sx={{
              color: 'primary.main',
              fontSize: { xs: '0.875rem', sm: '1rem' },
              fontWeight: 'bold',
            }}
          >
            ₪{hasDiscount ? product.finalPrice : product.price}
          </Typography>

          {hasDiscount && (
            <Typography
              component="span"
              sx={{
                color: 'text.secondary',
                fontSize: { xs: '0.75rem', sm: '0.85rem' },
                textDecoration: 'line-through',
              }}
            >
              ₪{product.price}
            </Typography>
          )}
        </Box>

        <Button
          variant="contained"
          size="small"
          onClick={() => handeleAddToCart()}
          disabled={addToCartPending}
          sx={{
            bgcolor: 'success.light',
            color: 'success.main',
            boxShadow: 0,
            textTransform: 'none',
            borderRadius: 9,
            px: { xs: 1, sm: 1.5 },
            py: 0.5,
            fontSize: { xs: '0.75rem', sm: '0.85rem' },
            minWidth: 'auto',
          }}
        >
          <ShoppingBagOutlinedIcon fontSize="small" />
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            {addToCartPending ? t('products.adding') : t('products.add')}
          </Box>
        </Button>
      </Box>
    </Card>
  );
}