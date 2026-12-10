import { Box, Button, Card, CardActionArea, CardContent, CardMedia, Rating, Typography } from '@mui/material'
import React from 'react'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { Link } from 'react-router'
import useAddToCart from '../../hooks/useAddToCart';
import { useAuthStore } from '../../store/useAuthStore';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

export default function ProductCard({ product }) {
  const token = useAuthStore((state) => state.token);
  const { mutate: addToCart, isPending: addToCartPending } = useAddToCart();
  const { t, i18n } = useTranslation();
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
        toast.error(t('products.addError'))
      }
    });
  }

  return (
    <>
      <Card sx={{
        '&:hover': { transform: 'scale(1.05)' },
        transition: 'transform 0.3s',
        height: '100%',
        borderRadius: 3,
        p: { xs: 1, sm: 1.5, md: 2 },
        boxShadow: 1,
        backgroundColor: 'navBackground.main',
      }}>
        <CardActionArea component={Link} to={`/Products/${product.id}`}
          sx={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
          <CardMedia component={'img'} image={product.image} alt={product.name}
            sx={{
              aspectRatio: '1 / 1',
              objectFit: 'contain',
              borderRadius: 2,
            }} />
          <CardContent sx={{
            flexGrow: 1,
            p: { xs: 1, sm: 1.5 },
          }}>
            <Typography sx={{
              color: 'primary.darker', fontSize: { xs: '0.85rem', sm: '1rem' },
            }}>
              {product.name}
            </Typography>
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
          <Typography
            variant="h6"
            sx={{
              color: 'primary.main',
              fontSize: { xs: '0.875rem', sm: '1rem' },
              fontWeight: 'bold',
            }}
          >
            ₪{product.price}
          </Typography>
          <Button
            variant="contained"
            size="small"
             onClick={() => handeleAddToCart()}
            disabled={addToCartPending}
            startIcon={<ShoppingBagOutlinedIcon fontSize="small" />}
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
            }} >
           { addToCartPending ? t('products.adding') : t('products.add')}
          </Button>
        </Box>
      </Card>
    </>
  )
}
