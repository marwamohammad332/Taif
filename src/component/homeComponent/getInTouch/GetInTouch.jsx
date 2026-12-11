import React from 'react'

export default function GetInTouch() {
  return (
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
          <Box sx={{ color: 'primary.main' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.25 }}>
              <StarsOutlinedIcon sx={{ fontSize: { xs: '0.85rem', sm: '1rem' } }} />
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: '0.725rem', sm: '0.825rem' },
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
              to="Category/5"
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
              to="Category/5"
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
              to="Category/5"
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

        {/* شبكة المنتجات */}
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
      </Container>
  )
}
