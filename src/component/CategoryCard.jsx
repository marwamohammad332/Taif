import {Skeleton, Box, Typography } from '@mui/material'
import { Link } from 'react-router'
import Clothes from '../assets/imges/Categories/Clothes.webp'
import accessories from '../assets/imges/Categories/accessories.webp'
import BeautyProducts from '../assets/imges/Categories/BeautyProducts.webp'
import electronics from '../assets/imges/Categories/electronics.webp'
import Mobiles from '../assets/imges/Categories/Mobiles.webp'
import Shoes from '../assets/imges/Categories/Shoes.webp'
import HomeAppliances from '../assets/imges/Categories/HomeAppliances.webp'
import Sports from '../assets/imges/Categories/Sports.webp'
import Kitchen from '../assets/imges/Categories/Kitchen.webp'
import Laptops from '../assets/imges/Categories/Laptops.webp'
import Books from '../assets/imges/Categories/Books.webp'
import BeautyCare from '../assets/imges/Categories/BeautyCare.webp'
import Toys from '../assets/imges/Categories/Toys.webp'
import Furniture from '../assets/imges/Categories/Furniture.webp'
import { useTranslation } from 'react-i18next'

const images = {
  5: Mobiles,
  6: Clothes,
  7: electronics,
  8: Shoes,
  9: accessories,
  10: HomeAppliances,
  11: BeautyProducts,
  12: Sports,
  14: Kitchen,
  15: Laptops,
  18: Books,
  20: BeautyCare,
  21: Toys,
  22: Furniture,
}

export default function CategoryCard({ category }) {
  const { t } = useTranslation()
  const isLoading = !category;
  return (
    <Box
      component={isLoading ? 'div' : Link}
      to={isLoading ? undefined : `/Category/${category.id}`}
      sx={{
        position: 'relative',
        textDecoration: 'none',
        width: '100%',
        minWidth: 0,
        aspectRatio: { xs: '4 / 3', sm: '1 / 1', md: '4 / 4.3' },
        overflow: 'hidden',
        borderRadius: 3,
        boxShadow: 1,
        ...(!isLoading && {
          '&:hover .category-img': {
            transform: 'scale(1.1)',
            transition: 'transform 0.5s',
          },
          '&:hover': {
            transform: 'translateY(-6px)',
            transition: 'transform 0.5s',
          },
        }),
      }}
    >
      {category ? (
        <>
          <Box
            component="img"
            src={images[category.id]}
            className="category-img"
            alt={category.name}
            sx={(theme) => ({
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              borderRadius: 3,
              transition: 'transform 0.5s ease-in-out',
              filter: theme.palette.mode === 'dark' ? 'brightness(0.7)' : 'none',
            })}
          />
          <Typography
            variant="h6"
            sx={{
              mt: 3,
              fontWeight: 600,
              fontSize: { xs: '0.875rem', sm: '0.95rem', md: '1rem' },
              color: 'primary.darker',
              position: 'absolute',
              zIndex: 90,
              inset: 0,
              display: 'flex',
              alignItems: 'flex-end',
              px: 2,
              width: 200,
              py: 2,
            }}
          >
            {category.name}
          </Typography>
        </>
      ) : (
        <Skeleton
          variant="rectangular"
          animation="wave"
          width="100%"
          height="100%"
          sx={{ borderRadius: 3 }}
        />
      )}
    </Box>
  );
}