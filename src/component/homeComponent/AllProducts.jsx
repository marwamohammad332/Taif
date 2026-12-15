import { Alert, Box, CircularProgress, Container, Typography } from '@mui/material';
import StarsOutlinedIcon from '@mui/icons-material/StarsOutlined';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import useDeals from '../../hooks/useDeals';
import ProductCard from '../Products/ProductCard';

export default function AllProducts() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useDeals();
  const limit = 4;

  if (isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Container sx={{ py: 3 }}>
        <Alert severity="error">{t('products.loadError')}</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: 'secondary.main' }}>
      <Container
        sx={{
          py: { xs: 3, sm: 4, md: 5 },
          px: { xs: 2, sm: 3 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            gap: { xs: 1.5, sm: 2 },
            mb: { xs: 2, sm: 2.5, md: 3 },
          }}
        >
          <Box >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.25 }}>
              <StarsOutlinedIcon sx={{ fontSize: { xs: '0.85rem', sm: '1rem' } }} />
              <Typography
                variant="body2"
                sx={{
                }}
              >
                {t('products.HANDPICKEDFAVORITES')}
              </Typography>
            </Box>

            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '1.35rem', sm: '1.6rem', md: '2rem' },
                fontWeight: 700,
                lineHeight: 1.25,
                color: 'primary.main'
              }}
            >
              {t('products.FeaturedProducts')}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: { xs: 0.75, sm: 1 },
              width: { xs: '100%', md: 'auto' },
            }}
          >
            <Typography
              variant="body2"
              component={Link}
              to="/BestSeller"
              sx={{
                textDecoration: 'none',
                px: { xs: 1.25, sm: 1.5 },
                py: 0.6,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                borderRadius: 9,
                fontSize: { xs: '0.75rem', sm: '0.85rem' },
                fontWeight: 500,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                '&:hover': { transform: 'scale(1.05)' },
                transition: 'transform 0.3s',
              }}
            >
              {t('products.BestSellers')}
            </Typography>

            <Typography
              variant="body2"
              component={Link}
              to="/NewArrivals"
              sx={{
                textDecoration: 'none',
                px: { xs: 1.25, sm: 1.5 },
                py: 0.6,
                bgcolor: 'navBackground.main',
                color: 'text.primary',
                borderRadius: 9,
                fontSize: { xs: '0.75rem', sm: '0.85rem' },
                fontWeight: 500,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                '&:hover': { transform: 'scale(1.05)' },
                transition: 'transform 0.3s',
              }}
            >
              {t('products.NewArrivals')}
            </Typography>

            <Typography
              variant="body2"
              component={Link}
              to="/Deals"
              sx={{
                textDecoration: 'none',
                px: { xs: 1.25, sm: 1.5 },
                py: 0.6,
                bgcolor: 'navBackground.main',
                color: 'text.primary',
                borderRadius: 9,
                fontSize: { xs: '0.75rem', sm: '0.85rem' },
                fontWeight: 500,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                '&:hover': { transform: 'scale(1.05)' },
                transition: 'transform 0.3s',
              }}
            >
              {t('products.Deals')}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(4, minmax(0, 1fr))',
            },
            gap: { xs: 1.25, sm: 2, md: 3 },
          }}
        >
          {Array.isArray(data) &&
            data.slice(0, limit).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </Box>
        <Box sx={{ mt: { xs: 2.5, sm: 3, md: 4 }, display: 'flex', justifyContent: 'end' }}>
          <Typography
            variant="body2"
            component={Link}
            to="/ProductsPage"
            sx={{
              display: 'inline-block',
              textDecoration: 'none',
              px: { xs: 1.5, sm: 2 },
              py: 0.75,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              borderRadius: 9,
              fontSize: { xs: '0.8rem', sm: '0.875rem' },
              fontWeight: 500,
              whiteSpace: 'nowrap',
              '&:hover': { transform: 'scale(1.05)' },
              transition: 'transform 0.3s',
            }}
          >
            {t('products.ShopAllProducts')}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}