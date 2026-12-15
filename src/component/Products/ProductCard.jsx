import { Box, Button, Card, CardActionArea, CardContent, CardMedia, Chip, Rating, Typography } from '@mui/material';
import React from 'react';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import StarIcon from '@mui/icons-material/Star';
import { Link } from 'react-router';
import useAddToCart from '../../hooks/useAddToCart';
import { useAuthStore } from '../../store/useAuthStore';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

export default function ProductCard({ product }) {
  const token = useAuthStore((state) => state.token);
  const { mutate: addToCart, isPending: addToCartPending } = useAddToCart();
  const { t } = useTranslation();
  const hasDiscount = Number(product.discount) > 0;
  const rateValue = Number(product?.rate ?? 0);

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
      <CardActionArea
        component={Link}
        to={`/Products/${product.id}`}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Box sx={{ position: 'relative' }}>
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
              value={rateValue}
              precision={0.5}
              readOnly
              size="small"
              emptyIcon={<StarIcon style={{ opacity: 0.35 }} fontSize="inherit" />}
            />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              {rateValue.toFixed(1)}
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
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0,
            gap: 0.3,
          }}
        >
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