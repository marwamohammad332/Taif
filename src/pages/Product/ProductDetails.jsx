import React, { useState } from 'react'
import useProduct from '../../hooks/useProduct'
import { Alert, Box, Breadcrumbs, Button, CircularProgress, Collapse, Container, Divider, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router';
import { Link as RouterLink } from 'react-router';
import ReviewItem from '../../component/Products/ReviewItem';
import useAddToCart from '../../hooks/useAddToCart';
import { useAuthStore } from '../../store/useAuthStore';
import { toast } from 'sonner';
import Link from '@mui/material/Link';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';
import ProductGrid from '../../component/ProductsDet/ProductGrid';
import Reviwes from '../../component/ProductsDet/Reviews';


const itemSx = {
  fontSize: { xs: '0.6875rem', sm: '0.75rem' },
  lineHeight: '1rem',
  letterSpacing: '0.023rem',
  whiteSpace: 'nowrap',
};
export default function ProductDetails() {
   const { id } = useParams();
  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();
  const { mutate: addToCart, isPending: addToCartPending } = useAddToCart();
  const { data, isPending, isError } = useProduct(id);
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const isRtl = language === 'ar';
 
  const [showReviews, setShowReviews] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  
 

  if (isPending) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
    <CircularProgress />
  </Box>
  if (isError) return <Alert severity='error' >{t('productDetails.loadError')}</Alert>

  const inStock = data.quantity > 0;
  const reviewsCount = data.reviews?.length ?? 0;

  const handeleAddToCart = () => {
    if (!token) {
      navigate('/Login')
      return;
    }
    addToCart(data.id, {
      onSuccess: () => {
        toast.success(t('productDetails.addedToCart'));

      },
      onError: () => {
        toast.error(t('productDetails.addToCartError'))
      }
    });
  }


  return (
    <>
      <Container sx={{
        py: { xs: 2, md: 4 },
        px: { xs: 1.5, sm: 3 },
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 2, md: 4 }
      }}>
        <Breadcrumbs
          aria-label="breadcrumb"
          sx={{
            '& .MuiBreadcrumbs-separator': { mx: { xs: 0.5, sm: 1 } },
            '& .MuiBreadcrumbs-ol': { flexWrap: 'wrap' },
          }}
          separator={
            <NavigateNextIcon
              sx={{
                fontSize: { xs: '1rem', sm: '1.25rem' },
                transform: isRtl ? 'scaleX(-1)' : 'none',
              }}
            />
          }
        >
          <Link
            component={RouterLink}
            to="/"
            underline="hover"
            color="text.primary"
            sx={{ ...itemSx, fontWeight: 500 }}
          >
            {t('navbar.links.home')}
          </Link>

          <Link
            component={RouterLink}
            to="/CategoriesPage"
            underline="hover"
            color="text.primary"
            sx={{ ...itemSx, fontWeight: 500 }}
          >
            {t('navbar.links.categories')}
          </Link>
          <Typography sx={{ ...itemSx, fontWeight: 500, color: 'text.secondary', whiteSpace: 'normal' }}>
            {data.name}
          </Typography>
        </Breadcrumbs>

        <ProductGrid data={data} handeleAddToCart={handeleAddToCart} inStock={inStock} addToCartPending={addToCartPending} reviewsCount={reviewsCount} />

        <Divider sx={{
          mt: { xs: 1, md: 3 },
          mb: { xs: 1, md: 3 },
          borderBottomWidth: 3
        }} />

        <Reviwes data={data} reviewsCount={reviewsCount} showReviews={showReviews} setShowReviews={setShowReviews} t={t} />
      </Container>

    </>
  )
}